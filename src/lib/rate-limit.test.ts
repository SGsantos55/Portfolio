import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { createMemoryRateLimiter } from "@/lib/rate-limit";

describe("createMemoryRateLimiter", () => {
  it("blocks after the limit and resets after the window", async () => {
    let t = 0;
    const limiter = createMemoryRateLimiter(2, 1000, () => t);
    expect((await limiter.check("ip")).ok).toBe(true);
    expect((await limiter.check("ip")).ok).toBe(true);
    expect((await limiter.check("ip")).ok).toBe(false);
    expect((await limiter.check("other")).ok).toBe(true);
    t = 1001;
    expect((await limiter.check("ip")).ok).toBe(true);
  });
});
