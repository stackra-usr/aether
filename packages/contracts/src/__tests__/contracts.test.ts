import { describe, it, expect } from "vitest";
import { Port, HttpMethod, Risk, ok, err, email, publicId } from "../index";

describe("Port", () => {
  it("is abstract", () => {
    expect(Port).toBeDefined();
  });
});

describe("Enums", () => {
  it("HttpMethod has values", () => {
    expect(HttpMethod.GET).toBe("GET");
    expect(HttpMethod.values).toContain("POST");
  });

  it("Risk has levels", () => {
    expect(Risk.L0).toBe("L0");
    expect(Risk.L4).toBe("L4");
  });
});

describe("Result", () => {
  it("ok returns success", () => {
    expect(ok(42)).toEqual({ ok: true, value: 42 });
  });

  it("err returns error", () => {
    expect(err("fail")).toEqual({ ok: false, error: "fail" });
  });
});

describe("Branded types", () => {
  it("email validates", () => {
    expect(email("test@example.com")).toBe("test@example.com");
    expect(() => email("invalid")).toThrow();
  });

  it("publicId generates", () => {
    const id = publicId("usr");
    expect(id).toMatch(/^usr_/);
  });
});
