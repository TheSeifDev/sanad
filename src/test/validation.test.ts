import { describe, expect, it } from "vitest";
import { messageInputSchema, ticketInputSchema } from "@/lib/validation";

describe("ticket input", () => {
  it("accepts a normal Arabic ticket", () => {
    const result = ticketInputSchema.parse({
      title: "مشكلة في تسجيل مادة",
      details: "تظهر رسالة تعارض عند حفظ التسجيل",
      category: "registration",
      urgent: false,
      language: "ar",
    });
    expect(result.title).toBe("مشكلة في تسجيل مادة");
  });

  it("rejects oversized and script-bearing invalid input", () => {
    expect(() =>
      ticketInputSchema.parse({
        title: "x".repeat(121),
        details: "valid details",
        category: "general",
        urgent: false,
        language: "ar",
      }),
    ).toThrow();
    expect(() => messageInputSchema.parse({ ticketId: "bad", body: "<script>" })).toThrow();
  });
});
