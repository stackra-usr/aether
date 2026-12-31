import { describe, it, expect } from "vitest";
import { renderToHtml, renderPage } from "../index";

describe("renderToHtml", () => {
  it("renders text", () => {
    const html = renderToHtml({ type: "text", props: { value: "Hello" } });
    expect(html).toContain("Hello");
  });

  it("renders heading", () => {
    const html = renderToHtml({ type: "heading", props: { value: "Title" } });
    expect(html).toContain("<h1");
    expect(html).toContain("Title");
  });

  it("renders button", () => {
    const html = renderToHtml({ type: "button", props: { label: "Click" } });
    expect(html).toContain("<button");
    expect(html).toContain("Click");
  });

  it("renders column with children", () => {
    const html = renderToHtml({
      type: "column",
      children: [
        { type: "text", props: { value: "A" } },
        { type: "text", props: { value: "B" } },
      ],
    });
    expect(html).toContain("A");
    expect(html).toContain("B");
  });
});

describe("renderPage", () => {
  it("wraps in HTML document", () => {
    const html = renderPage({ type: "text", props: { value: "Hello" } }, { title: "Test" });
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain("<title>Test</title>");
    expect(html).toContain("Hello");
  });
});
