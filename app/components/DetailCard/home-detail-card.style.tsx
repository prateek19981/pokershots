import { palette } from "app/theme/palette";
import { StyleSheet } from "react-native";

// Styles
export const styles = StyleSheet.create({
  detailsContainer: {
    flex: 1,
    gap: 8,
    justifyContent: "space-between",
    margin: 16,
  },
  details: {
    backgroundColor: palette.white,
    borderRadius: 16,
    padding: 16,
    gap: 8,
    shadowColor: palette.grey3E3,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.7,
    shadowRadius: 6,
    elevation: 14,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
  },
  childBox: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignContent: "center",
    flexWrap: "wrap",
    marginTop: 8,
    gap: 16,
  },
});
