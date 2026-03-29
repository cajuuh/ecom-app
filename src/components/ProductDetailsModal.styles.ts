import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(2, 6, 23, 0.35)",
  },
  modalCard: {
    maxHeight: "82%",
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 16,
  },
  modalImage: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    resizeMode: "contain",
    backgroundColor: "#f8fafc",
  },
  modalTitle: {
    marginTop: 12,
    color: "#0f172a",
    fontSize: 20,
    fontWeight: "700",
  },
  modalCategory: {
    marginTop: 6,
    color: "#475569",
    textTransform: "capitalize",
  },
  modalPrice: {
    marginTop: 8,
    color: "#0f766e",
    fontSize: 20,
    fontWeight: "700",
  },
  modalDescription: {
    marginTop: 12,
    color: "#334155",
    lineHeight: 20,
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: "row",
    gap: 10,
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
  secondaryButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e2e8f0",
    borderRadius: 12,
    minHeight: 44,
    paddingHorizontal: 10,
  },
  secondaryButtonText: {
    color: "#1e293b",
    fontWeight: "700",
  },
});
