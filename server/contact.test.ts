import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type PublicContext = Omit<TrpcContext, "user"> & { user: null };

function createPublicContext(): PublicContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("contact.submit", () => {
  it("validates required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // Test missing name
    await expect(
      caller.contact.submit({
        name: "",
        email: "test@example.com",
        message: "This is a test message",
      })
    ).rejects.toThrow();

    // Test invalid email
    await expect(
      caller.contact.submit({
        name: "John Doe",
        email: "invalid-email",
        message: "This is a test message",
      })
    ).rejects.toThrow();

    // Test short message
    await expect(
      caller.contact.submit({
        name: "John Doe",
        email: "test@example.com",
        message: "short",
      })
    ).rejects.toThrow();
  });

  it("accepts valid contact form submission", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "John Doe",
      email: "john@example.com",
      message: "This is a valid test message with enough content",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("Thank you");
    expect(result.submissionId).toBeDefined();
  });

  it("enforces field length limits", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    // Test name too long
    const longName = "a".repeat(256);
    await expect(
      caller.contact.submit({
        name: longName,
        email: "test@example.com",
        message: "This is a valid test message",
      })
    ).rejects.toThrow();

    // Test message too long
    const longMessage = "a".repeat(5001);
    await expect(
      caller.contact.submit({
        name: "John Doe",
        email: "test@example.com",
        message: longMessage,
      })
    ).rejects.toThrow();
  });
});
