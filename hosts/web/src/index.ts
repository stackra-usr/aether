/**
 * Web host renderer.
 * Renders schema trees to HTML.
 */
import type { SchemaNode } from "@aether/core";

/** Render options. */
export interface RenderOptions {
  /** Page title. */
  title?: string;
  /** Initial route. */
  route?: string;
}

/**
 * Render a schema tree to HTML.
 * @param schema - Schema node.
 * @returns HTML string.
 */
export function renderToHtml(schema: SchemaNode): string {
  return renderNode(schema);
}

/**
 * Render a schema node to HTML.
 * @param node - Schema node.
 * @returns HTML string.
 */
function renderNode(node: SchemaNode): string {
  const children = (node.children ?? []).map(renderNode).join("");
  const props = node.props ?? {};

  switch (node.type) {
    case "column":
      return `<div style="display:flex;flex-direction:column;gap:8px">${children}</div>`;
    case "row":
      return `<div style="display:flex;flex-direction:row;gap:8px">${children}</div>`;
    case "grid":
      return `<div style="display:grid;grid-template-columns:repeat(${props.columns ?? 3},1fr);gap:16px">${children}</div>`;
    case "section":
      return `<section style="padding:16px;border:1px solid #ddd;border-radius:8px">${children}</section>`;
    case "text":
      return `<span>${props.value ?? ""}</span>`;
    case "heading":
      return `<h1 style="margin:0">${props.value ?? ""}</h1>`;
    case "button":
      return `<button style="padding:8px 16px;cursor:pointer">${props.label ?? "Button"}</button>`;
    case "text-input":
      return `<input name="${props.name ?? ""}" placeholder="${props.label ?? ""}" value="${props.value ?? ""}" style="padding:8px;border:1px solid #ddd;border-radius:4px" />`;
    case "number-input":
      return `<input type="number" name="${props.name ?? ""}" placeholder="${props.label ?? ""}" value="${props.value ?? ""}" style="padding:8px;border:1px solid #ddd;border-radius:4px" />`;
    case "textarea":
      return `<textarea name="${props.name ?? ""}" placeholder="${props.label ?? ""}" style="padding:8px;border:1px solid #ddd;border-radius:4px">${props.value ?? ""}</textarea>`;
    case "badge":
      const colors: Record<string, string> = { success: "#22c55e", warning: "#f59e0b", default: "#6b7280" };
      const color = colors[props.variant as string] ?? colors.default;
      return `<span style="background:${color};color:white;padding:2px 8px;border-radius:4px;font-size:12px">${props.value ?? ""}</span>`;
    case "list":
      const items = (props.items as Array<{ id: string; primary: string; secondary?: string; badge?: string }>) ?? [];
      return `<ul style="list-style:none;padding:0">${items.map((i) => `<li style="padding:8px;border-bottom:1px solid #eee"><strong>${i.primary}</strong> ${i.secondary ?? ""} ${i.badge ? `<span style="background:#6b7280;color:white;padding:2px 8px;border-radius:4px;font-size:12px">${i.badge}</span>` : ""}</li>`).join("")}</ul>`;
    default:
      return `<div>${children}</div>`;
  }
}

/**
 * Render a full HTML page.
 * @param schema - Schema node.
 * @param options - Render options.
 * @returns Full HTML document.
 */
export function renderPage(schema: SchemaNode, options: RenderOptions = {}): string {
  const body = renderToHtml(schema);
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${options.title ?? "Aether"}</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #f9fafb; }
    * { box-sizing: border-box; }
  </style>
</head>
<body>
  ${body}
</body>
</html>`;
}

/**
 * Start the web host.
 * @param options - Render options.
 */
export function start(options: RenderOptions = {}): void {
  console.log(`Web host ready`);
}
