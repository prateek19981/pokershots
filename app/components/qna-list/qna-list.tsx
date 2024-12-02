import { Api } from "@baazi-games/poker-shots/services";
import { colors } from "app/theme/colors";
import { palette } from "app/theme/palette";
import React, { useCallback, useEffect, useState } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import Accordion from "react-native-collapsible/Accordion";
import Icon from "react-native-vector-icons/AntDesign";
import { styles } from "./qna-list.styles";

interface QnAListProps {
  tabName: string;
}

export interface FAQItem {
  _source: {
    question_id: number;
    question: string;
    answer: { data: string }[];
  };
}

export const QnAList = (props: QnAListProps) => {
  const [activeSections, setActiveSections] = useState([]);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchFaqData();
  }, []);

  const fetchFaqData = async () => {
    try {
      setIsLoading(true);
      const result = await Api.getFAQnGlossary({ filter: props.tabName });
      const { msg } = result;

      setData(msg);
      setIsLoading(false);
    } catch (Error) {
      setIsLoading(false);
      console.error("Error in fetching FAQ's", Error);
    }
  };

  const renderHeader = useCallback(
    (section: ObjectType, index: number, isActive: boolean) => {
      const transformStyle = {
        transform: [{ rotate: `${isActive ? 180 : 0}deg` }],
      };
      return (
        <View
          style={[
            styles.QuestionContainer,
            { borderBottomWidth: isActive ? 0 : 1 },
          ]}
        >
          <Text style={styles.QuestionText}>{section._source.question}</Text>
          <Icon
            name={"down"}
            style={[styles.ExpandIcon, transformStyle]}
            size={16}
            color={palette.grey9901}
          />
        </View>
      );
    },
    []
  );

  const renderContent = useCallback((section: ObjectType) => {
    return (
      <View style={styles.ContentContainer}>
        {section._source.answer.map((listItem) => (
          <View key={listItem.data} style={[styles.AnswerContainer]}>
            <Text style={styles.AnswerText}>{listItem.data}</Text>
          </View>
        ))}
      </View>
    );
  }, []);

  const updateSections = (indexes: number[]) => {
    setActiveSections(indexes);
  };

  if (isLoading) {
    return (
      <View style={styles.LoaderContainer}>
        <ActivityIndicator size={"large"} color={colors.palette.blue67} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.Container}>
      <View style={styles.FAQContainer}>
        <Accordion
          sections={data}
          activeSections={activeSections}
          renderHeader={renderHeader}
          renderContent={renderContent}
          onChange={updateSections}
          underlayColor={"transparent"}
          sectionContainerStyle={styles.SectionContainerStyle}
          renderAsFlatList={false}
        />
      </View>
    </ScrollView>
  );
};
