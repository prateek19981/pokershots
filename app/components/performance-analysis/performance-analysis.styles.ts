import { StyleSheet } from "react-native";
import { colors } from "../../theme";

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
  },
  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});