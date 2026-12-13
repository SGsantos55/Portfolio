import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": "1.2.3.4" }),
}));

const check = vi.fn();
vi.mock("@/lib/rate-limit", () => ({
  contactRateLimiter: { check: (k: string) => check(k) },
}));

import { submitContact } from "@/app/actions/contact";
import { initialContactState } from "@/lib/validation";

function form(over: Record<string, string> = {}) {
  const f = new FormData();
  const data = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    subject: "Hello there",
    message: "I would like to talk about an opportunity.",
    website: "",
    ...over,
  };
  for (const [k, v] of Object.entries(data)) f.set(k, v);
  return f;
}

const fetchMock = vi.fn();

beforeEach(() => {
  vi.restoreAllMocks();
  fetchMock.mockReset();
  check.mockReset().mockResolvedValue({ ok: true });
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("CONTACT_TO_EMAIL", "owner@example.com");
  vi.stubEnv("CONTACT_FROM_EMAIL", "Site <site@example.com>");
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("submitContact", () => {
  it("sends one email with reply-to on valid input", async () => {
    fetchMock.mockResolvedValue({ ok: true });
    const r = await submitContact(initialContactState, form());
    expect(r.status).toBe("success");
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.reply_to).toBe("ada@example.com");
    expect(body.subject).toBe("[Portfolio] Hello there");
    expect(body.to).toEqual(["owner@example.com"]);
  });

  it("returns field errors and keeps values on invalid input", async () => {
    const r = await submitContact(initialContactState, form({ email: "bad" }));
    expect(r.status).toBe("error");
    expect(r.fieldErrors?.email).toBeTruthy();
    expect(r.values?.name).toBe("Ada Lovelace");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fakes success without sending when the honeypot is filled", async () => {
    const r = await submitContact(
      initialContactState,
      form({ website: "http://spam" }),
    );
    expect(r.status).toBe("success");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects when rate limited", async () => {
    check.mockResolvedValue({ ok: false });
    const r = await submitContact(initialContactState, form());
    expect(r.status).toBe("error");
    expect(r.message).toMatch(/too many/i);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns a graceful error when the provider fails", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500 });
    const r = await submitContact(initialContactState, form());
    expect(r.status).toBe("error");
    expect(r.message).toContain("santosgadtaula@gmail.com");
    expect(r.values?.message).toBeTruthy();
  });

  it("returns a graceful error when the request throws", async () => {
    fetchMock.mockRejectedValue(new Error("timeout"));
    const r = await submitContact(initialContactState, form());
    expect(r.status).toBe("error");
  });

  it("does not send and reports a graceful error when unconfigured", async () => {
    vi.stubEnv("CONTACT_FROM_EMAIL", "");
    const r = await submitContact(initialContactState, form());
    expect(r.status).toBe("error");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(JSON.stringify(r)).not.toMatch(/CONTACT_FROM_EMAIL|RESEND/);
  });
});
