import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  headerActions: {
    alignItems: "flex-end",
    gap: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
  },
  subheading: {
    fontSize: 13,
    color: "#334155",
    marginTop: 2,
  },
  cartButton: {
    backgroundColor: "#0f766e",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  cartButtonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 12,
  },
  logoutButton: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  logoutButtonText: {
    color: "#334155",
    fontWeight: "700",
    fontSize: 12,
  },
});
