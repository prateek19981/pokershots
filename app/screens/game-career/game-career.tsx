import React, { JSX, useCallback, useMemo, useRef, useState } from 'react'
import { styles, TAB_WIDTH } from './game-career.styles'
import { useNavigation, RouteProp } from '@react-navigation/native'
import { ActivityIndicator, ScrollView, View } from 'react-native'
import {
  CareerHeader,
  CustomTouchableOpacity,
  ScreenHeader,
  CustomFastText,
  CareerLayout,
  NetworkError,
  TopScoresCash
} from '@poker-shots/components'
import { CAREER_TAB_ITEMS, SHOTS_GAME_STATS_GAME_TYPE } from '@poker-shots/utils'
import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { colors } from '@poker-shots/theme'
import { GameStats } from '../../components/game-stats/game-stats'

import { APIResult } from '@poker-shots/types'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'

type GameCareerRouteParams = {
  userData: {
    user_id: number
    avatar_img: string
    skill_score: number
    skill_score_rank: number
    state: string
    username: string
  }
}

const CAREER_TABS: CAREER_TAB_ITEMS[] = [
  CAREER_TAB_ITEMS.TourCareer,
  CAREER_TAB_ITEMS.Tour,
  CAREER_TAB_ITEMS.Cash,
  CAREER_TAB_ITEMS.Aof,
  CAREER_TAB_ITEMS.OFP
]

type GameCareerProps = {
  route: RouteProp<{ params: GameCareerRouteParams }, 'params'>
}

export const GameCareerMobile = ({ route }: GameCareerProps): JSX.Element => {
  const { params } = route
  const { userData } = params

  const fetchUserTournamentData = async () => {
    const payload = {
      winner_id: `1280327,${userData?.user_id}`
    }
    const result = await Api.getTournamentData(payload)
    return result
  }

  const {
    data: newData,
    isLoading,
    isError,
    refetch
  } = useQuery<APIResult>({
    queryKey: [`game-career-${userData?.user_id}`],
    queryFn: fetchUserTournamentData,
    retry: 3,
    retryDelay: 1000
  })

  const { data } = newData?.msg || {}

  const navigation = useNavigation()
  const [activeTab, setActiveTab] = useState<CAREER_TAB_ITEMS>(CAREER_TAB_ITEMS.TourCareer)
  const tabScrollRef = useRef<ScrollView>(null)

  const onTabPress = useCallback(
    (item: CAREER_TAB_ITEMS) => {
      const currentTab = activeTab
      const oldIndex = CAREER_TABS.findIndex((tab: CAREER_TAB_ITEMS) => tab === currentTab)
      const newIndex = CAREER_TABS.findIndex((tab: CAREER_TAB_ITEMS) => tab === item)
      createGAEvent(GA_EVENT_NAMES.TAB_CLICKED, {
        filterName: GA_FILTER_NAME.OPPONENTS_CAREER_TAB,
        filterValue: item,
        screenName: GA_SCREEN_NAMES.OPPONENTS_GAME_CAREER
      })
      if (newIndex === oldIndex) {
        return
      }
      setActiveTab(item)
      if ([0, 1].includes(newIndex)) {
        tabScrollRef.current?.scrollTo({ x: 0, y: 0, animated: true })
      } else if ([CAREER_TABS.length - 1, CAREER_TABS.length - 2].includes(newIndex)) {
        tabScrollRef.current?.scrollToEnd({ animated: true })
      } else {
        tabScrollRef.current?.scrollTo({ x: (newIndex - 1) * TAB_WIDTH, y: 0, animated: true })
      }
    },
    [activeTab]
  )

  const CareerTabs = useMemo(
    () => (
      <ScrollView
        ref={tabScrollRef}
        style={styles.TabsContainer}
        contentContainerStyle={styles.TabsContentContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      >
        {CAREER_TABS.map((item) => (
          <CustomTouchableOpacity
            key={`theme-tab-${item}`}
            disabled={activeTab === item}
            style={styles.Tab}
            onPress={() => onTabPress(item)}
          >
            <CustomFastText style={[styles.TabTitle, item === activeTab && styles.TabTitleActive]}>{item}</CustomFastText>
            {item === activeTab ? <View style={styles.ActiveTabIndicator} /> : null}
          </CustomTouchableOpacity>
        ))}
      </ScrollView>
    ),
    [activeTab]
  )

  //TODO[Ankit] : Add the correct user id

  const TabContent = useMemo(() => {
    switch (activeTab) {
      case CAREER_TAB_ITEMS.Cash:
        return (
          <>
            <GameStats shotsGameType={SHOTS_GAME_STATS_GAME_TYPE.CASH} userId={AppConfig.userId} />
            <TopScoresCash data={data[0] || {}} />
          </>
        )
      case CAREER_TAB_ITEMS.Tour:
        return <GameStats shotsGameType={SHOTS_GAME_STATS_GAME_TYPE.TOURNAMENT} userId={AppConfig.userId} />
      case CAREER_TAB_ITEMS.Aof:
        return <GameStats shotsGameType={SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD} userId={AppConfig.userId} />
      case CAREER_TAB_ITEMS.OFP:
        return <GameStats shotsGameType={SHOTS_GAME_STATS_GAME_TYPE.OFP} userId={AppConfig.userId} />
      case CAREER_TAB_ITEMS.TourCareer:
        return <CareerLayout data={data} />
    }
  }, [activeTab, data])

  const renderHeader = useMemo(() => {
    if (!data || data.length === 0) {
      return null
    }
    const firstUser = data[0] || {}
    return (
      <CareerHeader
        userName={firstUser.username ?? ''}
        mobile={firstUser.mobile ?? ''}
        location={firstUser.location ?? ''}
        activeSince={firstUser.reg_date ?? ''}
      />
    )
  }, [data])

  if (isError) return <NetworkError onRetry={refetch} />

  return (
    <View style={styles.Container}>
      <ScreenHeader title="Career" onBackButtonPress={() => navigation.goBack()} />
      {isLoading || !newData?.msg ? (
        <View style={styles.LoaderContainer}>
          <ActivityIndicator size={'large'} color={colors.palette.blue67} />
        </View>
      ) : (
        <>
          <View>
            {renderHeader}
            {CareerTabs}
          </View>
          <ScrollView
            horizontal={false}
            style={styles.ScrollContainer}
            contentContainerStyle={styles.ParentScrollContainer}
            scrollEventThrottle={16}
            showsVerticalScrollIndicator={false}
          >
            <View>{TabContent}</View>
          </ScrollView>
        </>
      )}
    </View>
  )
}
