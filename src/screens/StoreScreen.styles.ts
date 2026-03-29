import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f7f9",
  },
  page: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  searchInput: {
    height: 48,
    borderRadius: 12,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d2dce5",
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#0f172a",
    marginBottom: 10,
  },
  metricsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  metricLabel: {
    fontSize: 12,
    color: "#475569",
    fontWeight: "600",
  },
  centeredBlock: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  loadingText: {
    color: "#334155",
    fontWeight: "600",
  },
  errorText: {
    color: "#b91c1c",
    textAlign: "center",
    fontWeight: "600",
    marginBottom: 10,
  },
  retryButton: {
    backgroundColor: "#fecaca",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  retryButtonText: {
    color: "#7f1d1d",
    fontWeight: "700",
  },
  productsGrid: {
    paddingBottom: 18,
  },
});
