import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/validation";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Hello there",
  message: "I would like to talk about an opportunity.",
  website: "",
};

describe("contactSchema", () => {
  it("accepts valid input and trims values", () => {
    const r = contactSchema.safeParse({ ...valid, name: "  Ada  " });
    expect(r.success).toBe(true);
    expect(r.data?.name).toBe("Ada");
  });

  it.each([
    ["name", "A"],
    ["email", "not-an-email"],
    ["subject", "Hi"],
    ["message", "short"],
    ["message", "x".repeat(2001)],
    ["subject", "Line one\nBcc: evil@example.com"],
    ["website", "http://spam.example"],
  ])("rejects invalid %s", (field, value) => {
    expect(contactSchema.safeParse({ ...valid, [field]: value }).success).toBe(
      false,
    );
  });
});
