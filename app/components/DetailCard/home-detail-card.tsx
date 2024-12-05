import React from "react";
import { View, Text } from "react-native";
import { CustomInfoBox } from "../CustomInfoBox";
import { colors } from "app/theme/colors";
import { styles } from "./home-detail-card.style";

interface IHomeDetailCardProps {
  cardTitle: string;
  cardValue: string;
}
export const HomeDetailCard: React.FC<IHomeDetailCardProps> = (props) => {
  const { cardTitle = "", cardValue = "" } = props;

  return (
    <View style={styles.detailsContainer}>
      <View style={styles.details}>
        <View>
          <Text>{cardTitle}</Text>
        </View>
        <View>
          <Text style={styles.heading}>{cardValue}</Text>
        </View>
        <View style={styles.childBox}>
          <CustomInfoBox
            infoBoxTitle="Sessions Played"
            infoBoxValue="443"
            height={100}
            width={160}
            backgroundColor={colors.palette.purpleAFF}
          />
          <CustomInfoBox
            infoBoxTitle="Top Hand"
            infoBoxValue=""
            infoBoxChipContent="+23K"
            isTopHand={true}
            height={100}
            width={160}
            backgroundColor={colors.palette.green9B0}
          />
          <CustomInfoBox
            infoBoxTitle="Hands Played"
            infoBoxValue="3.5K+"
            height={100}
            width={160}
            backgroundColor={colors.palette.yellowFAF}
          />
          <CustomInfoBox
            infoBoxTitle="Win Rate"
            infoBoxValue="-38.5BB"
            height={100}
            width={160}
            backgroundColor={colors.palette.redFFC}
          />
        </View>
      </View>
    </View>
  );
};
