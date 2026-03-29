import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(2, 6, 23, 0.35)",
  },
  cartCard: {
    maxHeight: "90%",
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16,
    gap: 8,
  },
  cartTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a",
  },
  summaryCard: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    padding: 10,
    gap: 6,
  },
  summaryLine: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: {
    color: "#334155",
    fontWeight: "600",
  },
  summaryValue: {
    color: "#0f172a",
    fontWeight: "700",
  },
  summaryTotalLabel: {
    color: "#0f172a",
    fontWeight: "700",
    fontSize: 16,
  },
  summaryTotalValue: {
    color: "#0f766e",
    fontWeight: "700",
    fontSize: 16,
  },
  checkoutRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 6,
  },
  primaryButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0f766e",
    borderRadius: 12,
    minHeight: 44,
    paddingHorizontal: 10,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
  closeCartButton: {
    alignItems: "center",
    paddingVertical: 8,
  },
  closeCartButtonText: {
    color: "#334155",
    fontWeight: "600",
  },
});
