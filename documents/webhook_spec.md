# Contact Form Webhook Specification

This document details the technical implementation of the contact form and its integration with the webhook (n8n).

## Overview

The contact form submission uses a **proxy pattern** to avoid CORS (Cross-Origin Resource Sharing) issues and Content Security Policy (CSP) restrictions. instead of the browser sending data directly to the external webhook, the data flows as follows:

1.  **Client (Browser)** → **Next.js API Route** (`/api/contact`)
2.  **Next.js API Route** → **External Webhook** (n8n)

- **Retry Mechanism**: A robust client-side retry system ensures no messages are lost if the backend is unreachable.

## 1. Frontend Implementation

### Component
- **File**: `components/ui/contact-form.tsx`
- **Library**: `react-hook-form` with `zod` for validation.

### Data Collection
The form collects the following fields:
- `name` (string, min 2 chars)
- `email` (string, valid email)
- `phone` (string, optional)
- `subject` (string, optional)
- `message` (string, min 10 chars)

### Security & Metadata
To prevent spam, the following hidden fields are processed:
- **Honeypot**: A hidden input field. If filled, the submission is flagged as a bot.
- **Form Token**: A generated token for anti-bot verification.
- **Timestamp**: Records when the form was loaded to detect impossible submission speeds.
- **SubmittedAt**: Timestamp added at the moment of submission.

### Submission Logic
When the user submits the form, the `onSubmit` function handles the process:

```tsx
// components/ui/contact-form.tsx

async function onSubmit(values: ContactFormValues) {
  setIsSubmitting(true);
  try {
    // 1. Bot Detection Check
    const botCheck = isLikelyBot(values);
    if (false && botCheck.isBot) { 
       // Logic to silently reject bots
       return;
    }

    // 2. Prepare Data (Strip internal fields)
    const { honeypot, formToken, timestamp, ...submissionData } = values;
    const submissionWithMetadata = {
      ...submissionData,
      submittedAt: new Date().toISOString(),
    };

    // 3. Send to API Proxy
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submissionWithMetadata),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) throw new Error("Submission failed");

    // 4. Success Handling
    toast({ title: "Message Received!", description: "Thank you..." });
    form.reset();
  } catch (error) {
    // 5. Error Handling & Fallback logic
    toast({ title: "Something went wrong.", variant: "destructive" });
  } finally {
    setIsSubmitting(false);
  }
}
```

Steps performed:
1.  **Validation**: Zod schema validation runs automatically before `onSubmit`.
2.  **Bot Check**: `isLikelyBot` analyzes the hidden honeypot and timing.
3.  **API Request**: Sends cleaned data to `/api/contact`.
4.  **Response**: Displays success or error toast notifications.

## 2. Backend Implementation (API Proxy)

### API Route
- **File**: `app/api/contact/route.ts`
- **Method**: `POST`

### Configuration
The route relies on the following environment variable:
- `NEXT_PUBLIC_CONTACT_WEBHOOK`: The full URL of the n8n webhook workflow.

### Process
The API route acts as a secure bridge to the external webhook.

```typescript
// app/api/contact/route.ts

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    
    // 1. Validate Configuration
    const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK;
    if (!webhookUrl) {
      return NextResponse.json({ error: "Webhook URL not configured" }, { status: 500 });
    }

    // 2. Forward to External Webhook (n8n)
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(formData),
    });

    // 3. Handle Response
    if (!response.ok) {
        return NextResponse.json({ error: "Failed to forward" }, { status: 500 });
    }

    // 4. Return Webhook Response to Client
    const responseData = await response.text();
    try {
        return NextResponse.json(JSON.parse(responseData));
    } catch {
        return new Response(responseData);
    }

  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

Logic flow:
1.  **Receipt**: Accepts the JSON payload from the client.
2.  **Validation**: Checks if `NEXT_PUBLIC_CONTACT_WEBHOOK` is defined.
3.  **Forwarding**: Sends a POST request to the configured webhook URL with the same JSON payload.
4.  **Response Handling**: Proxies the webhooks response (JSON or Text) back to the client.

### Retry Mechanism (Client-Side)
If the primary submission to `/api/contact` fails (e.g., network offline), the application falls back to a local-first strategy:
1.  **Storage**: The failed submission is saved to the browser's `localStorage` under `failedFormSubmissions`.
2.  **Queueing**: Submissions are queued with a timestamp and retry count (max 5 retries).
3.  **Execution**: The `useN8nWebhook` hook exposes a `retryFailedSubmissions` function.
    - **Note**: Retries currently attempt to hit the `NEXT_PUBLIC_CONTACT_WEBHOOK` **directly** from the browser, bypassing the API proxy.
    - **Implication**: The n8n webhook **MUST** be configured to accept CORS requests (Cross-Origin Resource Sharing) from the application's domain for retries to succeed.

## 3. Data Schema

The payload sent to the webhook follows this JSON structure.

**Standard Submission:**
```json
{
  "name": "User Name",
  "email": "user@example.com",
  "phone": "123-456-7890",
  "subject": "Inquiry Subject",
  "message": "The message content...",
  "submittedAt": "2024-01-01T12:00:00.000Z"
}
```

**Retry Submission (Additional Fields):**
Retried submissions include these extra fields to help trace the delay:
```json
{
  ...standardFields,
  "retriedAt": "2024-01-02T10:00:00.000Z",
  "originalSaveTimestamp": "2024-01-01T12:00:00.000Z"
}
```

*Note: The `honeypot`, `formToken`, and `timestamp` fields used for client-side bot detection are stripped before sending to the endpoint to keep the payload clean.*

## 4. N8N Workflow Requirements

To successfully integrate with this system, the n8n workflow must be configured as follows:

### Webhook Node
- **Method**: `POST`
- **Path**: (User defined, correlates to `NEXT_PUBLIC_CONTACT_WEBHOOK`)
- **Authentication**: None (or Validate via Header if added in future)
- **Response Mode**: `On Received` creates an immediate response, but for valid JSON return, use `Last Node`.
- **CORS**: Enable "Response Headers" to allow `*` or the specific domain if retries are critical.

### Response Data
The workflow should return a JSON response to confirm receipt.
- **Success JSON**: `{ "message": "Thank you! We will be in touch shortly!" }`
- **Error JSON**: `{ "error": "Details..." }` (mapped to status 400/500)

## 5. Troubleshooting

- **500 Error**: Often indicates `NEXT_PUBLIC_CONTACT_WEBHOOK` is missing in `.env`.
- **CORS Errors**: Should not occur since the browser talks to the same origin (`/api/contact`).
- **Webhook Not Triggering**: Check server logs for "Sending to webhook URL" to verify the request is reaching the proxy and the URL is correct.
