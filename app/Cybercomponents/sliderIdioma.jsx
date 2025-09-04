import React, { useMemo, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  Dimensions,
  Platform,
} from "react-native";
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
export default function Combobox({
  items,
  value,
  onChange,
  placeholder = "Select language...",
  buttonStyle,
  listMaxHeight = 260,
  searchable = true,
  emptyText = "No framework found.",
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selectedItem = useMemo(
    () => items?.find((i) => i.value === value) ?? null,
    [items, value]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items || [];
    return (items || []).filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.value.toLowerCase().includes(q)
    );
  }, [items, query]);

  const selectValue = (v) => {
    const next = v === value ? null : v; // si tocas el mismo, deselecciona
    onChange?.(next);
    setOpen(false);
    setQuery("");
  };

  return (
    <View style={styles.root}>
      <Pressable
        onPress={() => setOpen(true)}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
          buttonStyle,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Abrir selector"
        accessibilityState={{ expanded: open }}
      >
        <Text
          style={[
            styles.buttonText,
            !selectedItem && styles.placeholderText,
          ]}
          numberOfLines={1}
        >
          {selectedItem ? selectedItem.label : placeholder}
        </Text>
        <Text style={styles.icon} aria-hidden>
          ˅
        </Text>
      </Pressable>

      <Modal
        transparent
        visible={open}
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        {/* Fondo que cierra al tocar fuera */}
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)} />

        {/* Contenedor del popover */}
        <View style={[styles.popover, { maxHeight: listMaxHeight }]}>
          {searchable && (
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Choose your language"
              style={styles.input}
              autoCapitalize="none"
              autoCorrect={false}
              clearButtonMode="while-editing"
              placeholderTextColor="#c5dadeff"
            />
          )}

          {filtered.length === 0 ? (
            <Text style={styles.empty}>{emptyText}</Text>
          ) : (
            <FlatList
              data={filtered}
              keyExtractor={(item) => item.value}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => {
                const selected = item.value === value;
                return (
                  <Pressable
                    onPress={() => !item.disabled && selectValue(item.value)}
                    disabled={item.disabled}
                    style={({ pressed }) => [
                      styles.item,
                      pressed && styles.itemPressed,
                      selected && styles.itemSelected,
                      item.disabled && styles.itemDisabled,
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{
                      selected,
                      disabled: !!item.disabled,
                    }}
                  >
                    <Text
                      style={[
                        styles.itemLabel,
                        item.disabled && styles.itemLabelDisabled,
                      ]}
                      numberOfLines={1}
                    >
                      {item.label}
                    </Text>
                    <Text style={[styles.check, selected && styles.checkVisible]}>
                      ✓
                    </Text>
                  </Pressable>
                );
              }}
              style={styles.list}
              contentContainerStyle={styles.listContent}
            />
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { width: 200 },
  button: {
    minHeight: 40,
    paddingHorizontal: 12,
   backgroundColor: 'rgba(255, 255, 255, .08)', 
   color: '#e8e8f0', 
  
    borderRadius: 12,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  buttonPressed: { opacity: 0.9 },
  buttonText: {
    fontSize: 14,
    color: "#c5dadeff",
    flex: 1,
    paddingVertical: 8,
    paddingRight: 8,
  },
  placeholderText: { color: "#6b7280" },
  icon: { marginLeft: 8, fontSize: 16, opacity: 0.6 },

  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  popover: {
    position: "absolute",

    left:SCREEN_W*0.1,
    top: 100, // sencillo; si quieres anclar al botón, te lo adapto
    backgroundColor: "rgba(255, 255, 255, .08)",
    borderRadius: 12,
    borderWidth: 1,
    width:SCREEN_W*0.8,
    borderColor: "#e5e7eb",
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
      },
      android: { elevation: 6 },
      default: {},
    }),
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#c5dadeff',
  },
  list: { maxHeight: 220 },
  listContent: {},
  empty: {
    padding: 12,
    fontSize: 14,
    color: "#6b7280",
  },
  item: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  itemPressed: { backgroundColor: "#f3f4f6" },
  itemSelected: { backgroundColor: "#f3f4f6" },
  itemDisabled: { opacity: 0.5 },
  itemLabel: { fontSize: 14, color: "#c5dadeff", flex: 1 },
  itemLabelDisabled: { color: "#9ca3af" },
  check: { width: 18, textAlign: "right", opacity: 0 },
  checkVisible: { opacity: 1 },
});
