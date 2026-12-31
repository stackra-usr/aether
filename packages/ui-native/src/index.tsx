/**
 * React Native renderer for Aether schema.
 */
import React from "react";
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, StyleSheet } from "react-native";
import type { SchemaNode } from "@aether/ui";

export interface RenderProps {
  node: SchemaNode;
  onAction?: (action: string, data?: unknown) => void;
}

const styles = StyleSheet.create({
  column: { flexDirection: "column", gap: 8 },
  row: { flexDirection: "row", gap: 8 },
  section: { padding: 16, borderWidth: 1, borderColor: "#ddd", borderRadius: 8 },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 8 },
  input: { padding: 12, borderWidth: 1, borderColor: "#ddd", borderRadius: 4, marginBottom: 8 },
  button: { padding: 12, backgroundColor: "#3b82f6", borderRadius: 4, alignItems: "center" },
  buttonText: { color: "white", fontWeight: "600" },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, backgroundColor: "#6b7280" },
  badgeText: { color: "white", fontSize: 12 },
  listItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
});

/**
 * Render a schema node to React Native.
 */
export function Schema({ node, onAction }: RenderProps): React.ReactElement | null {
  const children = (node.children ?? []).map((child, i) => (
    <Schema key={i} node={child} onAction={onAction} />
  ));
  const props = node.props ?? {};

  switch (node.type) {
    case "column":
      return <View style={styles.column}>{children}</View>;
    case "row":
      return <View style={styles.row}>{children}</View>;
    case "section":
      return <View style={styles.section}>{children}</View>;
    case "text":
      return <Text>{props.value as string}</Text>;
    case "heading":
      return <Text style={styles.heading}>{props.value as string}</Text>;
    case "text-input":
      return <TextInput style={styles.input} placeholder={props.label as string} defaultValue={props.value as string} />;
    case "number-input":
      return <TextInput style={styles.input} keyboardType="numeric" placeholder={props.label as string} defaultValue={String(props.value ?? "")} />;
    case "textarea":
      return <TextInput style={[styles.input, { height: 100 }]} multiline placeholder={props.label as string} defaultValue={props.value as string} />;
    case "button":
      return (
        <TouchableOpacity style={styles.button} onPress={() => onAction?.(props.action as string)}>
          <Text style={styles.buttonText}>{props.label as string}</Text>
        </TouchableOpacity>
      );
    case "badge":
      return (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{props.value as string}</Text>
        </View>
      );
    case "image":
      return <Image source={{ uri: props.src as string }} style={{ width: "100%", height: 200 }} resizeMode="cover" />;
    case "list":
      const items = (props.items as { id: string; primary: string; secondary?: string }[]) ?? [];
      return (
        <ScrollView>
          {items.map((item) => (
            <View key={item.id} style={styles.listItem}>
              <Text style={{ fontWeight: "600" }}>{item.primary}</Text>
              {item.secondary && <Text style={{ color: "#6b7280" }}>{item.secondary}</Text>}
            </View>
          ))}
        </ScrollView>
      );
    default:
      return <View>{children}</View>;
  }
}

export { Schema as default };
