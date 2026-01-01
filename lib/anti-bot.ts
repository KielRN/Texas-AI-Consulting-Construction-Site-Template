"use client";

/**
 * Utility functions for bot prevention
 */

// Generate a random token for form validation
export function generateFormToken(): string {
  return Math.random().toString(36).substring(2, 15) + 
         Math.random().toString(36).substring(2, 15);
}

// Check if submission happened too quickly (less than minSeconds)
export function isTooFast(timestamp: number, minSeconds: number = 3): boolean {
  const now = Date.now();
  const elapsedSeconds = (now - timestamp) / 1000;
  return elapsedSeconds < minSeconds;
}

// Check if submission happened too slowly (more than maxMinutes)
export function isTooSlow(timestamp: number, maxMinutes: number = 30): boolean {
  const now = Date.now();
  const elapsedMinutes = (now - timestamp) / (1000 * 60);
  return elapsedMinutes > maxMinutes;
}

// Comprehensive anti-bot check
export function isLikelyBot(formData: {
  honeypot?: string;
  timestamp: number;
  formToken: string;
}): { isBot: boolean; reason?: string } {
  // Check for honeypot field
  if (formData.honeypot && formData.honeypot.length > 0) {
    return { isBot: true, reason: "honeypot_filled" };
  }

  // Check for timing
  if (isTooFast(formData.timestamp)) {
    return { isBot: true, reason: "too_fast" };
  }

  if (isTooSlow(formData.timestamp)) {
    return { isBot: true, reason: "too_slow" };
  }

  // Check for token
  if (!formData.formToken || formData.formToken.length < 10) {
    return { isBot: true, reason: "invalid_token" };
  }

  return { isBot: false };
}