import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  checkoutPage: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  checkoutHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#e2e8f0",
  },
  checkoutTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f172a",
  },
  secondaryButtonText: {
    color: "#1e293b",
    fontWeight: "700",
  },
  webview: {
    flex: 1,
  },
  loaderOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    zIndex: 2,
    gap: 8,
  },
  loaderText: {
    color: "#334155",
    fontWeight: "600",
  },
  fallbackContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 10,
  },
  fallbackTitle: {
    color: "#0f172a",
    fontWeight: "700",
    fontSize: 18,
    textAlign: "center",
  },
  fallbackText: {
    color: "#334155",
    textAlign: "center",
    lineHeight: 22,
  },
  checkoutFooter: {
    padding: 35,
    borderTopWidth: 1,
    borderColor: "#e2e8f0",
    gap: 10,
  },
  checkoutHint: {
    color: "#334155",
    fontSize: 12,
    textAlign: "center",
  },
  primaryButton: {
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
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  successImage: {
    width: 80,
    height: 80,
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f172a",
    textAlign: "center",
    marginBottom: 8,
  },
  successDescription: {
    fontSize: 15,
    color: "#475569",
    textAlign: "center",
    lineHeight: 22,
  },
});
