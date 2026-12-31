/**
 * Web host renderer.
 * Renders schema trees in the browser.
 */
import type { IRSchema } from "@aether/ir";

/** Render options. */
export interface RenderOptions {
  /** Target element ID. */
  target: string;
  /** Initial route. */
  route?: string;
}

/**
 * Render a schema tree to the DOM.
 * @param schema - Schema IR node.
 * @param options - Render options.
 */
export function render(schema: IRSchema, options: RenderOptions): void {
  const target = document.getElementById(options.target);
  if (!target) throw new Error(`Target ${options.target} not found`);
  target.innerHTML = renderNode(schema);
}

/**
 * Render a schema node to HTML.
 * @param node - Schema node.
 * @returns HTML string.
 */
function renderNode(node: IRSchema): string {
  const children = node.children.map(renderNode).join("");
  switch (node.schemaType) {
    case "column": return `<div class="column">${children}</div>`;
    case "row": return `<div class="row">${children}</div>`;
    case "text": return `<span>${node.props.value ?? ""}</span>`;
    case "heading": return `<h1>${node.props.value ?? ""}</h1>`;
    case "button": return `<button>${node.props.label ?? ""}</button>`;
    case "text-input": return `<input name="${node.props.name ?? ""}" placeholder="${node.props.label ?? ""}" />`;
    case "badge": return `<span class="badge">${node.props.value ?? ""}</span>`;
    default: return `<div>${children}</div>`;
  }
}

/**
 * Start the web host.
 * @param options - Render options.
 */
export function start(options: RenderOptions): void {
  console.log(`Web host starting on ${options.target}`);
}
