import { Resend } from "resend";

import { appConfig } from "@/lib/config/app";
import type { DemoRequestFormValues } from "@/lib/validations/demo-request";

export class DemoRequestNotificationConfigError extends Error {}

type EmailProvider = "resend" | "postmark" | "brevo";

export class DemoRequestNotificationDeliveryError extends Error {
  provider: EmailProvider;
  providerCode?: string;

  constructor(message: string, provider: EmailProvider, providerCode?: string) {
    super(message);
    this.provider = provider;
    this.providerCode = providerCode;
  }
}

const fallbackNotificationRecipient = appConfig.supportEmail;
const placeholderEmails = new Set([
  "your-admin-email@yourdomain.com",
  "your-verified-sender@yourdomain.com",
  "notifications@smartdentpro.com",
  "support@smartdentpro.com"
]);
const placeholderSecrets = new Set([
  "your_resend_api_key",
  "your_postmark_server_token",
  "your_brevo_api_key"
]);

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatField(value: string | boolean) {
  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  return value.trim() ? value.trim() : "Not provided";
}

function getNotificationRecipients() {
  const rawRecipients =
    process.env.DEMO_REQUEST_NOTIFICATION_EMAILS ??
    process.env.DEMO_REQUEST_NOTIFICATION_EMAIL ??
    process.env.NOTIFICATION_FROM_EMAIL ??
    process.env.RESEND_FROM_EMAIL ??
    process.env.POSTMARK_FROM_EMAIL ??
    process.env.BREVO_FROM_EMAIL ??
    fallbackNotificationRecipient;

  return rawRecipients
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

function isPlaceholderEmail(value: string) {
  return placeholderEmails.has(value.trim().toLowerCase());
}

function isPlaceholderSecret(value: string | undefined) {
  if (!value) {
    return false;
  }

  return placeholderSecrets.has(value.trim().toLowerCase());
}

function hasUsableSecret(value: string | undefined) {
  const normalizedValue = value?.trim();

  return Boolean(normalizedValue && !isPlaceholderSecret(normalizedValue));
}

function getConfiguredEmailProvider(): EmailProvider {
  const explicitProvider = process.env.EMAIL_PROVIDER?.trim().toLowerCase();

  if (
    explicitProvider === "resend" ||
    explicitProvider === "postmark" ||
    explicitProvider === "brevo"
  ) {
    return explicitProvider;
  }

  if (hasUsableSecret(process.env.POSTMARK_SERVER_TOKEN)) {
    return "postmark";
  }

  if (hasUsableSecret(process.env.BREVO_API_KEY)) {
    return "brevo";
  }

  return "resend";
}

function getFromEmail(provider: EmailProvider) {
  const genericFromEmail = process.env.NOTIFICATION_FROM_EMAIL?.trim();

  if (genericFromEmail) {
    return genericFromEmail;
  }

  switch (provider) {
    case "postmark":
      return process.env.POSTMARK_FROM_EMAIL?.trim() ?? process.env.RESEND_FROM_EMAIL?.trim();
    case "brevo":
      return process.env.BREVO_FROM_EMAIL?.trim() ?? process.env.RESEND_FROM_EMAIL?.trim();
    case "resend":
    default:
      return process.env.RESEND_FROM_EMAIL?.trim();
  }
}

function buildDemoRequestText(values: DemoRequestFormValues) {
  return [
    "New SmartDent Pro demo request",
    "",
    `Name: ${values.firstName} ${values.lastName}`,
    `Work email: ${values.workEmail}`,
    `Phone number: ${values.phoneNumber}`,
    `Practice name: ${values.practiceName}`,
    `Website URL: ${formatField(values.websiteUrl)}`,
    `Current software: ${values.currentSoftware}`,
    `New business: ${formatField(values.isNewBusiness)}`,
    "",
    `Submitted at: ${new Date().toUTCString()}`
  ].join("\n");
}

function buildDemoRequestHtml(values: DemoRequestFormValues) {
  const fields = [
    ["First name", values.firstName],
    ["Last name", values.lastName],
    ["Work email", values.workEmail],
    ["Phone number", values.phoneNumber],
    ["Practice name", values.practiceName],
    ["Website URL", formatField(values.websiteUrl)],
    ["Current software", values.currentSoftware],
    ["New business", formatField(values.isNewBusiness)],
    ["Submitted at", new Date().toUTCString()]
  ];

  const rows = fields
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:12px 14px;border:1px solid #d7dfe3;background:#f5f7fa;font-weight:700;color:#243248;width:34%;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:12px 14px;border:1px solid #d7dfe3;color:#384657;">
            ${escapeHtml(String(value))}
          </td>
        </tr>
      `
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;background:#f6f7f5;padding:24px;color:#243248;">
      <div style="max-width:720px;margin:0 auto;background:#ffffff;border:1px solid #d7dfe3;border-radius:24px;overflow:hidden;">
        <div style="padding:24px 28px;background:linear-gradient(135deg,#20366b 0%,#2c9ba6 100%);color:#ffffff;">
          <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.28em;text-transform:uppercase;color:#ffd0ab;">
            SmartDent Pro
          </p>
          <h1 style="margin:0;font-size:30px;line-height:1.1;">New Request A Demo submission</h1>
        </div>
        <div style="padding:28px;">
          <p style="margin:0 0 20px;font-size:16px;line-height:1.7;color:#4d6176;">
            A new website visitor submitted the demo request form. The full lead details are below.
          </p>
          <table style="width:100%;border-collapse:collapse;border-spacing:0;">
            ${rows}
          </table>
        </div>
      </div>
    </div>
  `;
}

function validateCommonNotificationConfig(fromEmail: string | undefined, recipients: string[]) {
  if (fromEmail && isPlaceholderEmail(fromEmail)) {
    throw new DemoRequestNotificationConfigError(
      "The notification sender email is still using a placeholder value. Use NOTIFICATION_FROM_EMAIL or the provider-specific sender email with a real, provider-approved sender address."
    );
  }

  if (recipients.some(isPlaceholderEmail)) {
    throw new DemoRequestNotificationConfigError(
      "DEMO_REQUEST_NOTIFICATION_EMAIL is still using a placeholder recipient. Replace it with the real admin email address that should receive demo requests."
    );
  }
}

function requireProviderSecret(
  provider: EmailProvider,
  envName: string,
  value: string | undefined
) {
  if (!value?.trim()) {
    throw new DemoRequestNotificationConfigError(
      `${provider[0].toUpperCase()}${provider.slice(1)} is selected for demo notifications, but ${envName} is missing.`
    );
  }

  if (isPlaceholderSecret(value)) {
    throw new DemoRequestNotificationConfigError(
      `${envName} is still using a placeholder value. Replace it with a real ${provider} API key before submitting demo requests.`
    );
  }

  return value.trim();
}

async function sendViaResend(
  values: DemoRequestFormValues,
  fromEmail: string,
  recipients: string[]
) {
  const apiKey = requireProviderSecret("resend", "RESEND_API_KEY", process.env.RESEND_API_KEY);

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: recipients,
    replyTo: values.workEmail,
    subject: `New demo request: ${values.practiceName}`,
    html: buildDemoRequestHtml(values),
    text: buildDemoRequestText(values)
  });

  if (error) {
    throw new DemoRequestNotificationDeliveryError(error.message, "resend", error.name);
  }
}

async function sendViaPostmark(
  values: DemoRequestFormValues,
  fromEmail: string,
  recipients: string[]
) {
  const serverToken = requireProviderSecret(
    "postmark",
    "POSTMARK_SERVER_TOKEN",
    process.env.POSTMARK_SERVER_TOKEN
  );

  const response = await fetch("https://api.postmarkapp.com/email", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Postmark-Server-Token": serverToken
    },
    body: JSON.stringify({
      From: fromEmail,
      To: recipients.join(","),
      ReplyTo: values.workEmail,
      Subject: `New demo request: ${values.practiceName}`,
      HtmlBody: buildDemoRequestHtml(values),
      TextBody: buildDemoRequestText(values),
      MessageStream: "outbound"
    })
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as
      | { Message?: string; ErrorCode?: number }
      | null;

    throw new DemoRequestNotificationDeliveryError(
      payload?.Message ?? "Postmark could not send the email.",
      "postmark",
      payload?.ErrorCode?.toString() ?? response.status.toString()
    );
  }
}

async function sendViaBrevo(
  values: DemoRequestFormValues,
  fromEmail: string,
  recipients: string[]
) {
  const apiKey = requireProviderSecret("brevo", "BREVO_API_KEY", process.env.BREVO_API_KEY);

  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey
    },
    body: JSON.stringify({
      sender: {
        name: appConfig.name,
        email: fromEmail
      },
      to: recipients.map((email) => ({ email })),
      replyTo: {
        email: values.workEmail
      },
      subject: `New demo request: ${values.practiceName}`,
      htmlContent: buildDemoRequestHtml(values),
      textContent: buildDemoRequestText(values)
    })
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as
      | { message?: string; code?: string }
      | null;

    throw new DemoRequestNotificationDeliveryError(
      payload?.message ?? "Brevo could not send the email.",
      "brevo",
      payload?.code ?? response.status.toString()
    );
  }
}

export async function sendDemoRequestNotification(values: DemoRequestFormValues) {
  const provider = getConfiguredEmailProvider();
  const fromEmail = getFromEmail(provider);
  const recipients = getNotificationRecipients();

  if (!fromEmail || recipients.length === 0) {
    throw new DemoRequestNotificationConfigError(
      "Demo request notifications are not configured. Add a provider key plus NOTIFICATION_FROM_EMAIL or the provider-specific sender email, and set DEMO_REQUEST_NOTIFICATION_EMAIL."
    );
  }

  validateCommonNotificationConfig(fromEmail, recipients);

  switch (provider) {
    case "postmark":
      await sendViaPostmark(values, fromEmail, recipients);
      return;
    case "brevo":
      await sendViaBrevo(values, fromEmail, recipients);
      return;
    case "resend":
    default:
      await sendViaResend(values, fromEmail, recipients);
  }
}
