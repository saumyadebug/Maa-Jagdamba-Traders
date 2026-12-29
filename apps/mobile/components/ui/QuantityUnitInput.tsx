import { StyleSheet, View } from "react-native";
import { PRODUCT_UNITS, PRODUCT_UNIT_LABELS, type ProductUnit } from "@mjt/shared";

import { Input } from "./Input";
import { Select, type SelectOption } from "./Select";
import { spacing } from "@/theme/tokens";

export type QuantityUnitInputProps = {
  quantity: string;
  onQuantityChange: (value: string) => void;
  unit: ProductUnit;
  onUnitChange: (unit: ProductUnit) => void;
  /** Units offered in the picker (defaults to every supported unit). */
  units?: readonly ProductUnit[];
  invalid?: boolean;
};

/** Numeric quantity + unit picker side by side, for use inside FormField. */
export function QuantityUnitInput({
  quantity,
  onQuantityChange,
  unit,
  onUnitChange,
  units = PRODUCT_UNITS,
  invalid = false,
}: QuantityUnitInputProps) {
  const options: SelectOption[] = units.map((availableUnit) => ({
    label: PRODUCT_UNIT_LABELS[availableUnit],
    value: availableUnit,
  }));

  return (
    <View style={styles.row}>
      <Input
        accessibilityLabel="Quantity"
        keyboardType="decimal-pad"
        placeholder="0"
        value={quantity}
        onChangeText={onQuantityChange}
        invalid={invalid}
        style={styles.quantity}
      />
      <View style={styles.unit}>
        <Select
          label="Unit"
          placeholder="Unit"
          options={options}
          value={unit}
          invalid={invalid}
          onChange={(next) => {
            // Options are built from `units`, so the value is always a ProductUnit.
            onUnitChange(next as ProductUnit);
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "stretch",
  },
  quantity: { flex: 1 },
  unit: { flex: 1 },
});
