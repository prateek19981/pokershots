import { colors } from "@baazi-games/poker-shots/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderRadius: 8,
    backgroundColor: colors.palette.greyF0,
  },
  overlay: {
    flex: 1,
    position: 'relative',
  },
  gradient: {
    flex: 1,
  },
  staticPlaceholder: {
    backgroundColor: colors.palette.greyF0,
    borderRadius: 8,
  },
});
