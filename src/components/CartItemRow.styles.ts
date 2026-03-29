import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 8,
  },
  infoSection: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: "#0f172a",
    fontWeight: "700",
    fontSize: 13,
  },
  category: {
    color: "#64748b",
    textTransform: "capitalize",
    fontSize: 12,
  },
  price: {
    marginTop: 6,
    color: "#0f766e",
    fontWeight: "700",
  },
  actionsSection: {
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 8,
  },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  counterButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#e2e8f0",
    alignItems: "center",
    justifyContent: "center",
  },
  counterText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1e293b",
  },
  quantityText: {
    minWidth: 18,
    textAlign: "center",
    fontWeight: "700",
    color: "#0f172a",
  },
  removeButton: {
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  removeText: {
    color: "#b91c1c",
    fontWeight: "700",
    fontSize: 12,
  },
});
