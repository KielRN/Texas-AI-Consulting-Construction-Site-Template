import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // Get the form data from the request
    const formData = await request.json();

    // Log the received form data for debugging
    console.log("Received contact form submission:", formData);

    // Forward the data to the Make.com webhook
    const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK || "";

    // Validate that the webhook URL is set
    if (!webhookUrl) {
      console.error("NEXT_PUBLIC_CONTACT_WEBHOOK environment variable is not set");
      return NextResponse.json(
        { error: "Webhook URL not configured" },
        { status: 500 }
      );
    }
    console.log("Sending to webhook URL:", webhookUrl);
    console.log("With data:", JSON.stringify(formData, null, 2));

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(formData),
    });

    console.log("Webhook response status:", response.status);
    console.log("Webhook response headers:", Object.fromEntries([...response.headers.entries()]));

    // Check if the webhook request was successful
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Webhook error: ${response.status} - ${errorText}`);
      return NextResponse.json(
        { error: "Failed to forward to webhook", status: response.status },
        { status: 500 }
      );
    }

    // Get the raw response text from webhook
    const responseData = await response.text();
    console.log("Webhook raw response:", responseData);

    // DIRECT APPROACH: Try to return the webhook response directly without processing
    try {
      console.log("DIRECT APPROACH: Returning webhook response as-is");

      // Check if it's valid JSON first
      if (responseData && responseData.trim() !== "") {
        try {
          const parsed = JSON.parse(responseData);
          console.log("Webhook response is valid JSON:", parsed);
          return NextResponse.json(parsed);
        } catch (e) {
          // Not JSON, return as text
          console.log("Webhook response is not valid JSON, returning as text");
          return new Response(responseData, {
            headers: { 'Content-Type': 'text/plain' }
          });
        }
      } else {
        // Empty response, return a default message
        console.log("Webhook response is empty, returning default message");
        return NextResponse.json({
          message: "Thank you! We will be in touch shortly!"
        });
      }
    } catch (error) {
      console.error("Error directly returning webhook response:", error);
      // Fallback to a hardcoded response for testing
      return NextResponse.json({
        message: "Thank you! We will be in touch shortly!"
      });
    }
  } catch (error) {
    // Log and return any errors
    console.error("Error in contact API route:", error);
    return NextResponse.json(
      { error: "Internal server error", details: (error as Error).message },
      { status: 500 }
    );
  }
}