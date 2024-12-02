import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    overlayContainer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      top: 0,
      marginBottom: 70,
      justifyContent: "flex-end",
    },
    roundedBar: {
      position: "absolute",
      backgroundColor: "rgba(34, 128, 176, 1)",
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
    },
    container: {
      padding: 16,
      paddingLeft: 0,
      backgroundColor: "#fff",
      overflow: "hidden",
      borderRadius: 16, // Rounded corners
      alignItems: "center",
    },
  });
  