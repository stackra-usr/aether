/**
 * React renderer for Aether schema.
 */
import React from "react";
import type { SchemaNode } from "@aether/ui";

export interface RenderProps {
  node: SchemaNode;
  onAction?: (action: string, data?: unknown) => void;
}

/**
 * Render a schema node to React.
 */
export function Schema({ node, onAction }: RenderProps): React.ReactElement | null {
  const children = (node.children ?? []).map((child, i) => (
    <Schema key={i} node={child} onAction={onAction} />
  ));
  const props = node.props ?? {};

  switch (node.type) {
    case "column":
      return <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{children}</div>;
    case "row":
      return <div style={{ display: "flex", flexDirection: "row", gap: 8 }}>{children}</div>;
    case "grid":
      return <div style={{ display: "grid", gridTemplateColumns: `repeat(${props.columns ?? 3}, 1fr)`, gap: 16 }}>{children}</div>;
    case "section":
      return <section style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>{children}</section>;
    case "text":
      return <span>{props.value as string}</span>;
    case "heading":
      const Tag = `h${props.level ?? 1}` as keyof JSX.IntrinsicElements;
      return <Tag style={{ margin: 0 }}>{props.value as string}</Tag>;
    case "text-input":
      return <input name={props.name as string} placeholder={props.label as string} defaultValue={props.value as string} style={{ padding: 8, border: "1px solid #ddd", borderRadius: 4 }} />;
    case "number-input":
      return <input type="number" name={props.name as string} placeholder={props.label as string} defaultValue={props.value as number} style={{ padding: 8, border: "1px solid #ddd", borderRadius: 4 }} />;
    case "textarea":
      return <textarea name={props.name as string} placeholder={props.label as string} defaultValue={props.value as string} style={{ padding: 8, border: "1px solid #ddd", borderRadius: 4 }} />;
    case "select":
      const options = (props.options as { value: string; label: string }[]) ?? [];
      return (
        <select name={props.name as string} style={{ padding: 8, border: "1px solid #ddd", borderRadius: 4 }}>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
    case "button":
      return (
        <button
          onClick={() => onAction?.(props.action as string)}
          style={{ padding: "8px 16px", cursor: "pointer", background: props.variant === "primary" ? "#3b82f6" : "#6b7280", color: "white", border: "none", borderRadius: 4 }}
        >
          {props.label as string}
        </button>
      );
    case "badge":
      const colors: Record<string, string> = { success: "#22c55e", warning: "#f59e0b", error: "#ef4444", info: "#3b82f6" };
      return <span style={{ background: colors[props.variant as string] ?? "#6b7280", color: "white", padding: "2px 8px", borderRadius: 4, fontSize: 12 }}>{props.value as string}</span>;
    case "image":
      return <img src={props.src as string} alt={props.alt as string} style={{ maxWidth: "100%" }} />;
    case "list":
      const items = (props.items as { id: string; primary: string; secondary?: string }[]) ?? [];
      return (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {items.map((item) => (
            <li key={item.id} style={{ padding: 8, borderBottom: "1px solid #eee" }}>
              <strong>{item.primary}</strong> {item.secondary}
            </li>
          ))}
        </ul>
      );
    case "table":
      const columns = (props.columns as { key: string; label: string }[]) ?? [];
      const rows = (props.rows as Record<string, unknown>[]) ?? [];
      return (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>{columns.map((c) => <th key={c.key} style={{ textAlign: "left", padding: 8, borderBottom: "2px solid #ddd" }}>{c.label}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>{columns.map((c) => <td key={c.key} style={{ padding: 8, borderBottom: "1px solid #eee" }}>{String(row[c.key] ?? "")}</td>)}</tr>
            ))}
          </tbody>
        </table>
      );
    default:
      return <div>{children}</div>;
  }
}

export { Schema as default };
