import { describe, it, expect } from "vitest";
import { renderSchema, renderPage } from "../schema";

describe("renderSchema", () => {
  it("renders text", () => {
    const blood = renderSchema({ type: "text", props: { value: "Hello" } });
    expect(blood).toContain('artery.html.span("Hello")');
  });

  it("renders heading", () => {
    const blood = renderSchema({ type: "heading", props: { value: "Title" } });
    expect(blood).toContain('artery.html.h1("Title")');
  });

  it("renders button", () => {
    const blood = renderSchema({ type: "button", props: { label: "Click" } });
    expect(blood).toContain('artery.html.button("Click")');
  });

  it("renders column with children", () => {
    const blood = renderSchema({
      type: "column",
      children: [
        { type: "text", props: { value: "A" } },
        { type: "text", props: { value: "B" } },
      ],
    });
    expect(blood).toContain("artery.html.div");
    expect(blood).toContain('"A"');
    expect(blood).toContain('"B"');
  });
});

describe("renderPage", () => {
  it("generates page function", () => {
    const blood = renderPage("/", "Home", { type: "text", props: { value: "Hello" } });
    expect(blood).toContain('@artery.get(path: "/")');
    expect(blood).toContain("fn index()");
    expect(blood).toContain("// Home");
  });

  it("handles nested routes", () => {
    const blood = renderPage("/users/list", "Users", { type: "text", props: { value: "" } });
    expect(blood).toContain("fn users_list()");
  });
});
