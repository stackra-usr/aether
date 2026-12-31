import { describe, it, expect } from "vitest";
import { define, ok, err } from "../index";

describe("define", () => {
  it("creates a rule", () => {
    const rule = define.rule({
      owner: "test",
      intent: "Test rule",
      run: (n: number) => ok(n * 2),
    });
    expect(rule.owner).toBe("test");
    expect(rule.run(5)).toEqual({ ok: true, value: 10 });
  });

  it("creates a page", () => {
    const page = define.page({
      route: "/",
      intent: "Test page",
      view: () => ({ type: "text", props: { value: "Hello" } }),
    });
    expect(page.route).toBe("/");
    expect(page.view({}).type).toBe("text");
  });

  it("creates a query", () => {
    const query = define.query({
      owner: "test",
      intent: "Test query",
      run: () => [1, 2, 3],
    });
    expect(query.run()).toEqual([1, 2, 3]);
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
