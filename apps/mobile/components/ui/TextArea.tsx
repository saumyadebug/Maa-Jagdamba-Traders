import { StyleSheet } from "react-native";

import { Input, type InputProps } from "./Input";
import { spacing } from "@/theme/tokens";

export type TextAreaProps = InputProps;

/** Multiline Input for long text — min height 120, content top-aligned. */
export function TextArea({ style, ...rest }: TextAreaProps) {
  return <Input {...rest} multiline textAlignVertical="top" style={[styles.textArea, style]} />;
}

const styles = StyleSheet.create({
  textArea: {
    minHeight: 120,
    paddingTop: spacing.md,
    textAlignVertical: "top",
  },
});
