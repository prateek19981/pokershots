import { StyleSheet, ViewStyle } from "react-native";
import { colors } from "../../theme/colors";

const HAND_HISTORY_LIST_PADDING_BOTTOM = 100

export const styles = StyleSheet.create({
    Container: {
      flex: 1,
      backgroundColor: colors.palette.white
    } as ViewStyle,
  
    FlatListContainer: {
      paddingTop: 10,
      paddingBottom: HAND_HISTORY_LIST_PADDING_BOTTOM,
      paddingHorizontal: 16
    } as ViewStyle
  })
  