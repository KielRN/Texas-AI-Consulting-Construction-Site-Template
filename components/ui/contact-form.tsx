"use client";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useN8nWebhook, SubmissionPayload } from "@/hooks/n8n-webhook";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { generateFormToken, isLikelyBot } from "@/lib/anti-bot";

// Form validation schema
const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
  honeypot: z.string().max(0).optional(), // Should be empty if filled by a human
  formToken: z.string(),
  timestamp: z.number()
});

// Form data type based on the schema
type ContactFormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    isRetrying,
    saveFailedSubmission,
    retryFailedSubmissions
  } = useN8nWebhook();

  // Initialize form with react-hook-form
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      honeypot: "",
      formToken: generateFormToken(),
      timestamp: Date.now()
    },
  });

  // Handle form submission
  async function onSubmit(values: ContactFormValues) {
    setIsSubmitting(true);

    try {
      // Log complete form values for debugging (except sensitive data)
      console.log("Form submission values:", {
        ...values,
        formToken: values.formToken ? "present" : "missing",
        honeypot: values.honeypot ? "filled (bot indicator)" : "empty (correct)",
        timestamp: values.timestamp,
        timeElapsed: (Date.now() - values.timestamp) / 1000 + " seconds"
      });

      // Check for bot indicators with detailed logging
      const botCheck = isLikelyBot(values);
      console.log("Bot check result:", botCheck);

      // TEMPORARILY BYPASS BOT DETECTION FOR TESTING
      if (false && botCheck.isBot) {
        // If it's a bot, silently reject but show success message
        console.log("Bot detected:", botCheck.reason);

        // Show success message even though we're not processing the submission
        // This helps prevent bots from knowing they were detected
        toast({
          title: "Message sent!",
          description: "Thank you for contacting us. We'll get back to you soon.",
        });

        form.reset();
        return;
      }

      // Prepare data for submission - remove bot detection fields
      const { honeypot, formToken, timestamp, ...submissionData } = values;

      // Add metadata to submission
      const submissionWithMetadata = {
        ...submissionData,
        submittedAt: new Date().toISOString(),
      };

      // Log exactly what we're sending for debugging
      console.log("Preparing to send to webhook:", JSON.stringify(submissionWithMetadata, null, 2));

      let submitSuccess = false;

      try {
        console.log("⏳ Fetch starting to webhook...");

        // Use our Next.js API endpoint instead of directly calling the webhook
        // This avoids Content Security Policy (CSP) restrictions
        const apiUrl = "/api/contact";
        console.log("Using API proxy URL:", apiUrl);

        console.log("Sending form data to API endpoint...");
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submissionWithMetadata),
          // Add a longer timeout (browser default is too short)
          signal: AbortSignal.timeout(10000), // 10 second timeout
        });

        // Log detailed response info for debugging
        console.log("✅ Webhook response received!");
        console.log("Webhook response status:", response.status);
        console.log("Webhook response status text:", response.statusText);
        console.log("Response headers:", [...response.headers.entries()]);

        if (!response.ok) {
          const errorText = await response.text().catch(() => "Could not read response body");
          console.error("Webhook error response:", errorText);
          throw new Error(`Submission failed with status: ${response.status} - ${errorText}`);
        }

        submitSuccess = true;

        console.log("✅ Webhook submission SUCCESSFUL");

        // Get the raw response text first
        const rawText = await response.text();
        console.log("RAW RESPONSE TEXT:", rawText);

        // This line will actually display in the console for debugging
        if (typeof window !== 'undefined') {
          console.log('%c WEBHOOK RESPONSE RECEIVED ', 'background: #0f0; color: #000', rawText);
        }

        // Attempt to extract a message
        let messageToDisplay = "Thank you for your message!";

        try {
          // Try parsing as JSON first
          if (rawText && rawText.trim()) {
            const jsonData = JSON.parse(rawText);
            console.log("Parsed JSON data:", jsonData);

            if (jsonData && typeof jsonData === 'object' && !Array.isArray(jsonData) && jsonData.message) {
              messageToDisplay = jsonData.message;
              console.log("Found message property:", messageToDisplay);
            } else {
              // If no message property, or it's an array (n8n execution data), use default
              console.log("No explicit message property found or response is an array. Using default success message.");
              // We don't want to show the raw JSON execution data to the user
            }
          }
        } catch (e) {
          console.error("Error parsing response JSON:", e);
          // If not JSON or parsing fails, use the raw text
          if (rawText && rawText.trim()) {
            messageToDisplay = rawText;
            console.log("Using raw text as message");
          }
        }

        // Show toast with message
        toast({
          title: "Message Received!",
          description: messageToDisplay,
        });

        console.log("Toast notification triggered with message:", messageToDisplay);

      } catch (fetchError) {
        console.error("❌ Fetch error details:", fetchError);

        // Type guard for error objects
        if (fetchError instanceof Error) {
          console.error("Error name:", fetchError.name);
          console.error("Error message:", fetchError.message);

          // Check for specific network errors
          if (fetchError instanceof TypeError && fetchError.message === 'Failed to fetch') {
            console.error("This is a typical CORS or network connectivity error");
          }
        }

        // If the API call fails, save using the hook's function
        const saved = saveFailedSubmission(submissionWithMetadata as SubmissionPayload & { submittedAt: string });
        console.log("Saved to localStorage via hook:", saved);

        if (saved) {
          // Reset the form since we've saved the data
          form.reset({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
            honeypot: "",
            formToken: generateFormToken(),
            timestamp: Date.now()
          });

          setIsSubmitting(false);
          return;
        }

        // If we couldn't save it locally (hook returned false), pass the error up
        throw fetchError;
      }

      // Reset form if submission was successful
      if (submitSuccess) {
        form.reset({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
          honeypot: "",
          formToken: generateFormToken(),
          timestamp: Date.now()
        });
      }
    } catch (error) {
      console.error("Error submitting form:", error);

      // Provide more helpful error message based on error type
      let errorMessage = "Your message could not be sent. Please try again later.";

      // Type guard to safely work with the error object
      if (error instanceof Error) {
        // Specific error handling for network issues
        if (error instanceof TypeError && error.message.includes("fetch")) {
          errorMessage = "Network error: Please check your internet connection and try again.";
        }
        // Handle timeout errors
        else if (error.name === "AbortError") {
          errorMessage = "Request timed out. The server may be temporarily unavailable.";
        }

        // Include the error message for additional context (only in development)
        if (process.env.NODE_ENV === 'development') {
          errorMessage += ` (Error: ${error.message})`;
        }
      }

      // Show detailed error message
      toast({
        title: "Something went wrong.",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold text-black mb-6">Send Us a Message</h2>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Your email address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone (optional)</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="Your phone number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subject</FormLabel>
                  <FormControl>
                    <Input placeholder="Subject" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Message</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="How can we help you?"
                    className="min-h-32 resize-y"
                    rows={5}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Honeypot field - hidden from humans, but bots might fill it out */}
          <FormField
            control={form.control}
            name="honeypot"
            render={({ field }) => (
              <FormItem style={{ display: 'none' }}>
                <FormControl>
                  <Input
                    autoComplete="off"
                    tabIndex={-1}
                    {...field}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {/* Hidden fields for the form token and timestamp */}
          <input type="hidden" {...form.register("formToken")} />
          <input type="hidden" {...form.register("timestamp")} />

          <Button
            type="submit"
            className="w-full bg-primary text-white hover:bg-primary/90"
            disabled={isSubmitting || isRetrying}
          >
            {isSubmitting ? "Sending..." : (isRetrying ? "Retrying..." : "Send Message")}
          </Button>
        </form>
      </Form>
    </Card>
  );
}