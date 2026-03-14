import { NextResponse } from "next/server";

import {
  DemoRequestNotificationConfigError,
  DemoRequestNotificationDeliveryError,
  sendDemoRequestNotification
} from "@/lib/notifications/demo-request-email";
import { demoRequestSchema } from "@/lib/validations/demo-request";

function getDeliveryErrorMessage(error: DemoRequestNotificationDeliveryError) {
  if (process.env.NODE_ENV === "production") {
    return "We could not deliver the demo request notification right now. Please try again in a moment.";
  }

  if (error.provider === "resend") {
    switch (error.providerCode) {
      case "suspended_api_key":
        return "Resend rejected the request because this API key is suspended. Generate a new Resend API key, update RESEND_API_KEY in your .env, and restart the dev server.";
      case "invalid_api_Key":
      case "invalid_api_key":
        return "Resend rejected the request because the API key is invalid. Replace RESEND_API_KEY with a fresh key from Resend and restart the dev server.";
      case "invalid_from_address":
        return "Resend rejected the sender address. For testing, use RESEND_FROM_EMAIL=onboarding@resend.dev, or verify your custom domain in Resend before sending from it.";
      default:
        return `Resend could not deliver the demo request email: ${error.message}`;
    }
  }

  if (error.provider === "postmark") {
    return `Postmark could not deliver the demo request email: ${error.message}`;
  }

  if (error.provider === "brevo") {
    if (
      error.providerCode === "unauthorized" ||
      error.message.toLowerCase().includes("key not found") ||
      error.message.toLowerCase().includes("not found")
    ) {
      return "Brevo rejected the request because BREVO_API_KEY is invalid. Replace it with a real Brevo API key, keep only one EMAIL_PROVIDER in .env, and restart the dev server.";
    }

    return `Brevo could not deliver the demo request email: ${error.message}`;
  }

  return error.message;
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsedPayload = demoRequestSchema.safeParse(payload);

  if (!parsedPayload.success) {
    return NextResponse.json(
      {
        status: "error",
        message: "Please review the demo request details and try again.",
        fieldErrors: parsedPayload.error.flatten().fieldErrors
      },
      { status: 400 }
    );
  }

  try {
    await sendDemoRequestNotification(parsedPayload.data);

    return NextResponse.json({
      status: "success",
      message: "Your request has been submitted and the SmartDent admin team has been notified."
    });
  } catch (error) {
    if (error instanceof DemoRequestNotificationConfigError) {
      return NextResponse.json(
        {
          status: "error",
          message: error.message
        },
        { status: 503 }
      );
    }

    if (error instanceof DemoRequestNotificationDeliveryError) {
      console.error("Demo request notification delivery failed:", error.message);

      return NextResponse.json(
        {
          status: "error",
          message: getDeliveryErrorMessage(error)
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        status: "error",
        message: "Something went wrong while submitting your request. Please try again."
      },
      { status: 500 }
    );
  }
}
