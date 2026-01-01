"use client";

import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";

// Type for the data that is actually submitted/stored (without bot/timestamp fields)
export interface SubmissionPayload {
    name: string;
    email: string;
    phone?: string;
    message: string;
    // submittedAt is added by the primary API or when sending to webhook directly
}

// Type for stored submissions with metadata
export interface StoredSubmission {
    data: SubmissionPayload;
    timestamp: string; // ISO string of when it was originally saved to localStorage
    retryCount: number;
}

const FAILED_SUBMISSIONS_KEY = 'failedFormSubmissions';
const MAX_RETRIES = 5;
const N8N_WEBHOOK_URL = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK || ""; // Direct n8n webhook for retries

export function useN8nWebhook() {
    const { toast } = useToast();
    const [isRetrying, setIsRetrying] = useState(false);

    const getStoredSubmissions = useCallback((): StoredSubmission[] => {
        try {
            if (typeof window === "undefined" || !window.localStorage) return [];
            const stored = localStorage.getItem(FAILED_SUBMISSIONS_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error reading submissions from localStorage:', error);
            return [];
        }
    }, []);

    const saveStoredSubmissions = useCallback((submissions: StoredSubmission[]) => {
        try {
            if (typeof window === "undefined" || !window.localStorage) return;
            localStorage.setItem(FAILED_SUBMISSIONS_KEY, JSON.stringify(submissions));
        } catch (error) {
            console.error('Error saving submissions to localStorage:', error);
        }
    }, []);


    const saveFailedSubmission = useCallback((submissionData: SubmissionPayload): boolean => {
        try {
            const submissions = getStoredSubmissions();
            submissions.push({
                data: submissionData,
                timestamp: new Date().toISOString(), // Timestamp of when it's saved for retry
                retryCount: 0,
            });
            saveStoredSubmissions(submissions);
            console.log('Saved failed submission to localStorage');
            // Toast is now more generic as the main form will also show a specific message
            toast({
                title: "Message saved for later",
                description: "Your message has been saved locally and will be sent when possible.",
            });
            return true;
        } catch (error) {
            console.error('Failed to save submission to localStorage:', error);
            toast({
                title: "Save Error",
                description: "Could not save your message locally. Please try again.",
                variant: "destructive",
            });
            return false;
        }
    }, [getStoredSubmissions, saveStoredSubmissions, toast]);

    const retryFailedSubmissions = useCallback(async () => {
        setIsRetrying(true);

        // Validate webhook URL is available
        if (!N8N_WEBHOOK_URL) {
            console.error("NEXT_PUBLIC_CONTACT_WEBHOOK environment variable is not set");
            toast({
                title: "Configuration Error",
                description: "The contact system is not properly configured. Please try again later.",
                variant: "destructive",
            });
            setIsRetrying(false);
            return;
        }

        let submissions = getStoredSubmissions(); // Make it mutable for updating retryCount

        if (submissions.length === 0) {
            setIsRetrying(false);
            return;
        }

        console.log(`Attempting to retry sending ${submissions.length} pending submissions`);

        const results = await Promise.allSettled(
            submissions.map(async (submission, index) => {
                if (submission.retryCount >= MAX_RETRIES) {
                    return { success: false, index, reason: 'too_many_retries' };
                }
                try {
                    // Prepare data for n8n, potentially adding a submittedAt if not present
                    const payloadForWebhook = {
                        ...submission.data,
                        retriedAt: new Date().toISOString(), // Indicate this is a retry
                        originalSaveTimestamp: submission.timestamp,
                    };

                    const response = await fetch(N8N_WEBHOOK_URL, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Accept": "application/json",
                        },
                        body: JSON.stringify(payloadForWebhook),
                        mode: 'cors',
                        credentials: 'omit',
                        signal: AbortSignal.timeout(8000), // 8 second timeout
                    });

                    if (!response.ok) {
                        throw new Error(`Failed with status: ${response.status}`);
                    }
                    return { success: true, index };
                } catch (error) {
                    // Ensure submissions array is the one being modified
                    const currentSubmissions = getStoredSubmissions();
                    if (currentSubmissions[index]) { // Check if submission still exists at this index
                        currentSubmissions[index].retryCount += 1;
                        // This modification won't persist unless saveStoredSubmissions is called with this modified array.
                        // The filtering logic below handles persistence.
                    }
                    return { success: false, index, reason: 'fetch_error', error };
                }
            })
        );

        // Update retry counts for submissions that failed during this attempt
        // This needs to be done carefully to reflect the actual state.
        let submissionsAfterAttempt = getStoredSubmissions(); // Get fresh copy
        results.forEach((result, i) => {
            if (result.status === 'fulfilled' && !result.value.success && result.value.reason === 'fetch_error') {
                if (submissionsAfterAttempt[i] && submissionsAfterAttempt[i].timestamp === submissions[i].timestamp) { // ensure it's the same submission
                    submissionsAfterAttempt[i].retryCount = submissions[i].retryCount + 1; // Use the incremented count from the map
                }
            } else if (result.status === 'rejected') { // Also count as a failed attempt
                if (submissionsAfterAttempt[i] && submissionsAfterAttempt[i].timestamp === submissions[i].timestamp) {
                    submissionsAfterAttempt[i].retryCount = submissions[i].retryCount + 1;
                }
            }
        });


        const updatedSubmissions = submissionsAfterAttempt.filter((submission, index) => {
            const result = results[index];
            // Keep if the attempt failed or if it was marked as too_many_retries initially and wasn't processed
            if (result.status === 'fulfilled') {
                if (result.value.success) return false; // Successfully sent, remove
                if (result.value.reason === 'too_many_retries' && submission.retryCount >= MAX_RETRIES) return true; // Keep if already maxed out
                // If fetch_error, it's kept, and retryCount was updated above.
                return true;
            }
            return true; // Rejected promises (network errors etc.), keep for now, retryCount updated
        });

        // Filter out submissions that have reached max retries AFTER this attempt
        const finalSubmissionsToStore = updatedSubmissions.filter(s => s.retryCount < MAX_RETRIES);
        saveStoredSubmissions(finalSubmissionsToStore);

        const successCount = results.filter(r => r.status === 'fulfilled' && r.value.success).length;

        if (successCount > 0) {
            toast({
                title: "Pending messages sent",
                description: `Successfully sent ${successCount} pending message(s).`,
            });
        }

        const remainingAfterRetry = finalSubmissionsToStore.length;
        const attemptedCount = submissions.length; // submissions that were attempted in this batch
        const permanentlyFailedCount = updatedSubmissions.length - remainingAfterRetry;


        if (successCount === 0 && attemptedCount > 0) {
            if (remainingAfterRetry > 0) {
                toast({
                    title: "Retry Incomplete",
                    description: "Could not send all pending messages. Some may require further retries.",
                    variant: "destructive",
                });
            } else if (permanentlyFailedCount > 0) {
                toast({
                    title: "Retry Limit Reached",
                    description: `${permanentlyFailedCount} message(s) could not be sent after multiple retries and have been discarded.`,
                    variant: "destructive",
                });
            } else {
                toast({
                    title: "Retry Failed",
                    description: "Could not send pending messages at this time. Please check your connection.",
                    variant: "destructive",
                });
            }
        } else if (successCount > 0 && permanentlyFailedCount > 0) {
            toast({
                title: "Some Messages Failed Permanently",
                description: `${permanentlyFailedCount} message(s) could not be sent after multiple retries and have been discarded. Others were successful.`,
                variant: "destructive",
            });
        }


        setIsRetrying(false);
    }, [getStoredSubmissions, saveStoredSubmissions, toast]);

    return {
        isRetrying,
        saveFailedSubmission,
        retryFailedSubmissions,
    };
}
