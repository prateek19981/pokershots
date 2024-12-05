import { HomeDetailCard } from "app/components/DetailCard";
import React, { useState } from "react";
import { View, GestureResponderEvent, FlatList } from "react-native";
import { DateSelection } from "../date-selection/data-selection";

// Props for the reusable component
type ToggleComponentProps = {
  sections: any[];
};

export const CashComponentSection: React.FC<ToggleComponentProps> = ({
  sections,
}) => {
  const [weeklyToggle, setWeeklyToggle] = useState(false);

  const toggleSwitch = (event: GestureResponderEvent) => {
    const newState = !weeklyToggle;
    setWeeklyToggle(newState);
  };

  const renderSection = ({ item: section, index }) => {
    switch (section.type) {
      case "CURRENT_COMPONENT":
        return (
          <>
            <DateSelection />
            <HomeDetailCard cardTitle="Time Played" cardValue="2232 Minutes" />
          </>
        );
      case "LAST_COMPONENT":
        return (
          <HomeDetailCard cardTitle="Time Played" cardValue="2232 Minutes" />
        );
    }
  };

  return (
    <View>
      <FlatList
        data={sections}
        renderItem={renderSection}
        keyExtractor={(item, index) => `${index}_${item.label}`}
      />
    </View>
  );
};
