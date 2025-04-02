import { Api } from '@poker-shots/services'
import { colors } from '@poker-shots/theme'
import { palette } from '@poker-shots/theme'
import React, { useCallback, useState } from 'react'
import { View, Text, ScrollView, ActivityIndicator } from 'react-native'
import Accordion from 'react-native-collapsible/Accordion'
import { useQuery } from '@tanstack/react-query'
import { styles } from './qna-list.styles'
import { APIResult } from '../../types/types'
import Icon from '@expo/vector-icons/EvilIcons'
import { getIsWeb } from '@poker-shots/utils'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'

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

  const isWeb = getIsWeb()

  const fetchFAQnGlossary = async () => {
    const result = await Api.getFAQnGlossary({ filter: props.tabName || 'faq' })
    return result
  }

  const { data, isLoading } = useQuery<APIResult>({
    queryKey: [props.tabName],
    queryFn: fetchFAQnGlossary
  })

  const { msg: sections } = data || {}

  const renderHeader = useCallback((section: ObjectType, index: number, isActive: boolean) => {
    const checkLastFaq = index === sections?.length - 1
    const transformStyle = {
      transform: [{ rotate: `${isActive ? 180 : 0}deg` }, { translateY: -2 }]
    }

    return section?._source?.question ? (
      <View
        style={[
          styles.QuestionContainer,
          // eslint-disable-next-line react-native/no-inline-styles
          { borderBottomWidth: isActive || checkLastFaq ? 0 : 1 }
        ]}
      >
        <Text style={styles.QuestionText}>{section?._source?.question}</Text>

        <Icon name={'chevron-down'} style={[styles.ExpandIcon, transformStyle]} size={34} color={palette.grey9901} />
      </View>
    ) : null
  }, [])

  const renderContent = useCallback(
    (section: ObjectType) => (
      <View style={styles.ContentContainer}>
        {section?._source?.answer?.map((listItem) => (
          <View key={listItem.data} style={styles.AnswerContainer}>
            <Text style={styles.AnswerText}>{listItem?.data}</Text>
          </View>
        ))}
      </View>
    ),
    []
  )

  const updateSections = (indexes: number[]) => {
    setActiveSections(indexes)

    // Get the clicked section index (last one in the array)
    const clickedIndex = indexes[indexes.length - 1]

    // Only track if we have valid sections and index
    if (sections && clickedIndex !== undefined && sections[clickedIndex]?._source?.question) {
      createGAEvent(GA_EVENT_NAMES.ACCORDION_CLICKED, {
        accordionName: sections[clickedIndex]._source.question,
        tabName: props.tabName,
        screenName: GA_SCREEN_NAMES.FAQ
      })
    }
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
      <View style={[styles.FAQContainer, isWeb && styles.EntendedFAQContainer]}>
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
