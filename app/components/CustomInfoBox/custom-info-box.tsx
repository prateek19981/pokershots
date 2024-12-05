import React from "react";
import { View, StyleSheet, Text, ViewStyle } from "react-native";
import { IconCard } from "../icon-card";
import { palette } from "app/theme/palette";

interface InfoBoxProps {
  infoBoxTitle: string;
  infoBoxValue: string;
  infoBoxChipContent?: string;
  isTopHand?: boolean;
  height: number;
  width: number;
  backgroundColor: string;
}

const CARD_WIDTH = 26;
const CARD_HEIGHT = (86 / 58) * CARD_WIDTH;
export const CustomInfoBox: React.FC<InfoBoxProps> = (props) => {
  const {
    infoBoxTitle = "",
    infoBoxValue = "",
    infoBoxChipContent = "",
    isTopHand = false,
    height,
    width,
    backgroundColor,
  } = props;
  const styles = StyleSheet.create({
    infoBox: {
      height: height,
      width: width,
      flexDirection: "column",
      justifyContent: "space-between",
      backgroundColor: backgroundColor,
      borderRadius: 16,
      padding: 16,
    },
    value: {
      fontSize: 24,
      fontWeight: "800",
    },
    content: {
      fontSize: 14,
      flexDirection: "row",
      justifyContent: "space-between",
    },
    cardIcon: {
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      borderRadius: 2,
    } as ViewStyle,
    cards: {
      flexDirection: "row",
      justifyContent: "flex-start",
    } as ViewStyle,
    chip: {
      height: 16,
      justifyContent: "center",
      alignItems: "center",
      width: 30,
      borderRadius: 25,
      backgroundColor: palette.white,
      color: palette.black,
    },
    chipText: {
      fontSize: 9,
    },
  });
  const cards: Array<any> = [];
  const overlap = true;

  const renderDeck = () => {
    const renderCards: any = ["2C", "3C", "4C", "5C", "6C"];
    const marginRight = overlap ? 0 : 3;
    for (let i = 0; i < renderCards.length; i++) {
      const left = overlap ? -i * 3 : 0;
      cards.push(
        <IconCard
          deckType={"classic"}
          key={`key${i}`}
          cardType={renderCards[i]}
          style={[styles.cardIcon, { marginRight, left }]}
        />
      );
    }
    return <View style={styles.cards}>{cards}</View>;
  };

  return (
    <View style={styles.infoBox}>
      <View style={styles.content}>
        <Text>{infoBoxTitle}</Text>
        {!!infoBoxChipContent && (
          <View style={styles.chip}>
            <Text style={styles.chipText}>{infoBoxChipContent}</Text>
          </View>
        )}
      </View>
      {isTopHand ? (
        renderDeck()
      ) : (
        <Text style={styles.value}>{infoBoxValue}</Text>
      )}
    </View>
  );
};
