"use server";

import { headers } from "next/headers";
import { site } from "@/data/site";
import { getEmailConfig, sendContactEmail } from "@/lib/email";
import { contactRateLimiter } from "@/lib/rate-limit";
import {
  contactSchema,
  type ContactField,
  type ContactState,
} from "@/lib/validation";

const fields: ContactField[] = ["name", "email", "subject", "message"];

const success: ContactState = {
  status: "success",
  message: "Thanks — your message is on its way.",
};

function failure(
  message: string,
  values?: ContactState["values"],
): ContactState {
  return { status: "error", message, values };
}

function sendFailureMessage(): string {
  return site.email
    ? `Couldn't send your message. Please email me directly at ${site.email}.`
    : "Couldn't send your message. Please try again later.";
}

async function clientKey(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown"
  );
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = Object.fromEntries(
    [...fields, "website"].map((k) => [k, String(formData.get(k) ?? "")]),
  );
  const values = Object.fromEntries(fields.map((k) => [k, raw[k]]));

  // Bots get the same result as real senders, and nothing is sent.
  if (raw.website !== "") return success;

  const limit = await contactRateLimiter.check(await clientKey());
  if (!limit.ok) {
    return failure(
      "Too many messages. Please try again in a few minutes.",
      values,
    );
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField;
      if (fields.includes(key) && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors,
      values,
    };
  }

  const { config, missing } = getEmailConfig();
  if (!config) {
    console.error(
      `[contact] Email is not configured; missing: ${missing.join(", ")}`,
    );
    return failure(sendFailureMessage(), values);
  }

  try {
    await sendContactEmail(config, parsed.data);
  } catch (error) {
    console.error(
      "[contact] Email delivery failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return failure(sendFailureMessage(), values);
  }

  return {
    status: "success",
    message: `Thanks — your message is on its way. I'll reply to ${parsed.data.email}.`,
  };
}
