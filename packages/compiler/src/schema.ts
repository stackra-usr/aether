/**
 * Schema to Blood renderer.
 * Converts SchemaNode to Artery HTML generation.
 */

export interface SchemaNode {
  type: string;
  props?: Record<string, unknown>;
  children?: SchemaNode[];
}

/**
 * Generate Blood code that renders a schema node.
 */
export function renderSchema(node: SchemaNode, indent = 0): string {
  const pad = "    ".repeat(indent);
  const children = (node.children ?? []).map((c) => renderSchema(c, indent + 1)).join("\n");
  const props = node.props ?? {};

  switch (node.type) {
    case "column":
      return `${pad}artery.html.div(style: "display:flex;flex-direction:column") {\n${children}\n${pad}}`;
    case "row":
      return `${pad}artery.html.div(style: "display:flex;flex-direction:row") {\n${children}\n${pad}}`;
    case "text":
      return `${pad}artery.html.span("${props.value ?? ""}")`;
    case "heading":
      return `${pad}artery.html.h1("${props.value ?? ""}")`;
    case "button":
      return `${pad}artery.html.button("${props.label ?? "Button"}")`;
    case "text-input":
      return `${pad}artery.html.input(name: "${props.name ?? ""}", placeholder: "${props.label ?? ""}")`;
    case "section":
      return `${pad}artery.html.section {\n${children}\n${pad}}`;
    default:
      return `${pad}artery.html.div {\n${children}\n${pad}}`;
  }
}

/**
 * Generate a full page function.
 */
export function renderPage(route: string, intent: string, schema: SchemaNode): string {
  const fnName = route.replace(/\//g, "_").replace(/^_/, "") || "index";
  const body = renderSchema(schema, 1);
  return `// ${intent}
@artery.get(path: "${route}")
fn ${fnName}() -> artery.Response {
    let html = ${body}
    artery.ok(html)
}`;
}
