import "server-only";

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type EmailConfig = {
  apiKey: string;
  to: string;
  from: string;
};

export function getEmailConfig(): {
  config: EmailConfig | null;
  missing: string[];
} {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  const missing = [
    !apiKey && "RESEND_API_KEY",
    !to && "CONTACT_TO_EMAIL",
    !from && "CONTACT_FROM_EMAIL",
  ].filter((v): v is string => Boolean(v));
  if (!apiKey || !to || !from) return { config: null, missing };
  return { config: { apiKey, to, from }, missing: [] };
}

export function buildEmail(config: EmailConfig, m: ContactMessage) {
  return {
    from: config.from,
    to: [config.to],
    reply_to: m.email,
    subject: `[Portfolio] ${m.subject.replace(/[\r\n]+/g, " ")}`,
    text: `Name: ${m.name}\nEmail: ${m.email}\n\n${m.message}\n`,
  };
}

// Throws on any failure; callers must not expose the error to visitors.
export async function sendContactEmail(
  config: EmailConfig,
  m: ContactMessage,
): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(buildEmail(config, m)),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    throw new Error(`Resend responded with status ${res.status}`);
  }
}
