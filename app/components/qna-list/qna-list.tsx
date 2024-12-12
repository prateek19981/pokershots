import { Api } from '@baazi-games/poker-shots/services'
import { colors } from 'app/theme/colors'
import { palette } from 'app/theme/palette'
import React, { useCallback, useEffect, useState } from 'react'
import { View, Text, ScrollView, ActivityIndicator } from 'react-native'
import Accordion from 'react-native-collapsible/Accordion'
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query'
import { styles } from './qna-list.styles'

interface QnAListProps {
  tabName: string
}

export interface FAQItem {
  _source: {
    question_id: number
    question: string
    answer: { data: string }[]
  }
}

export const QnAList = (props: QnAListProps) => {
  const [activeSections, setActiveSections] = useState([])

  const fetchFAQnGlossary = async () => {
    const result = await Api.getFAQnGlossary({ filter: props.tabName || 'faq' })
    return result
  }

  const { data, isLoading, isError, error } = useQuery<APIResult>({
    queryKey: [props.tabName],
    queryFn: fetchFAQnGlossary
  })

  const { msg: sections } = data || {}

  const renderHeader = useCallback(
    (section: ObjectType, index: number, isActive: boolean) => {
      const transformStyle = {
        transform: [{ rotate: `${isActive ? 180 : 0}deg` }]
      }

      return section?._source?.question
        ? (
          <View
            style={[
              styles.QuestionContainer,
              { borderBottomWidth: isActive ? 0 : 1 }
            ]}
          >
            <Text style={styles.QuestionText}>{section?._source?.question}</Text>
            <Ionicons
              name={'down'}
              style={[styles.ExpandIcon, transformStyle]}
              size={16}
              color={palette.grey9901}
            />
          </View>
        )
        : null
    },
    []
  )

  const renderContent = useCallback((section: ObjectType) => (
    <View style={styles.ContentContainer}>
      {section?._source?.answer?.map((listItem) => (
        <View key={listItem.data} style={styles.AnswerContainer}>
          <Text style={styles.AnswerText}>{listItem?.data}</Text>
        </View>
      ))}
    </View>
  ), [])

  const updateSections = (indexes: number[]) => {
    setActiveSections(indexes)
  }

  if (isLoading) {
    return (
      <View style={styles.LoaderContainer}>
        <ActivityIndicator size={'large'} color={colors.palette.blue67} />
      </View>
    )
  }

  if (!sections?.length) return null

  return (
    <ScrollView style={styles.Container}>
      <View style={styles.FAQContainer}>
        <Accordion
          sections={sections}
          activeSections={activeSections}
          renderHeader={renderHeader}
          renderContent={renderContent}
          onChange={updateSections}
          underlayColor={'transparent'}
          sectionContainerStyle={styles.SectionContainerStyle}
          renderAsFlatList={false}
        />
      </View>
    </ScrollView>
  )
}
