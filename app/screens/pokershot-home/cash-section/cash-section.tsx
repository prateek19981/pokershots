import React, { useCallback, memo, useEffect } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { EmptyMessage, HomeDetailCard, NetworkError } from '@poker-shots/components'
import { DateSelection } from '../date-selection/data-selection'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { styles } from './cash-section.style'
import moment from 'moment'
import { ToggleConstants, usePokerShotSummaryFilter } from './use-poker-shot-summary-filter'
import { getImage } from '@poker-shots/assets'
import { CURRENT_CARD_BANNER, TOURNAMENT_BANNER, LAST_CARD_BANNER, DEFAULT_SECTION } from './cash-section-props'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ShimmerCardLoader } from '../../../components/shimmer-cards'
import { Section, getTournamentInfoBoxData, getCashInfoBoxData } from '../pokershot-home.utils'
import Animated, { runOnJS, useAnimatedScrollHandler } from 'react-native-reanimated'
import { GAME_TYPES } from '../../analyse-tagged-hands/analyse-tagged-hands.props'
import { FILTER_TYPE, usePokerShotHomeStore } from '../../../navigation/pokershots-home-navigator/pokershots-home-navigator'
import { getIsPlayerDataEmpty, getIsPlayerDataEmptyForTournament } from './cash-section.helpers'
import { EmptyState } from '../../../components/empty-state'

const getLastWeekSelection = (filterType) => {
  if (filterType === ToggleConstants.weekly) {
    return ToggleConstants.last_week
  } else if (filterType === ToggleConstants.monthly) {
    return ToggleConstants.last_month
  } else {
    return ToggleConstants.last_week
  }
}

const AnimatedFlatList = Animated.FlatList

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'GameSessions'>

interface Props {
  sections: any[]
  isTournament: boolean
  scrollY: any
  onScrollStart: () => void
  onScrollEnd: (lastScrollPosition) => void
}

const CashComponentSectionComponent = (props: Props) => {
  const { sections, isTournament = false, scrollY, onScrollStart, onScrollEnd } = props

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y
      runOnJS(onScrollStart)()
    },
    onEndDrag: () => {
      runOnJS(onScrollEnd)(scrollY.value)
    },
    onMomentumEnd: () => {
      runOnJS(onScrollEnd)(scrollY.value)
    }
  })

  const { filters, setFilterType, toggleDateSelector, playerData, tournamentSummaryData, isLoading, isError, refetch, isTournamentLoading } =
    usePokerShotSummaryFilter({ type: isTournament ? 'TOUR' : 'CASH' })
  const {
    filters: lastSectionFilter,
    playerData: lastWeekPlayerData,
    tournamentSummaryData: lastWeekTournamentSummaryData,
    isLoading: isLastLoading,
    toggleDateSelector: toogleTourDateSelector,
    isTournamentLoading: isTourLastLoading,
    setFilterType: lastSectionSetFilterType
  } = usePokerShotSummaryFilter({ defaultSelection: getLastWeekSelection(filters.filterType), type: isTournament ? 'TOUR' : 'CASH' })

  const { selectedTab } = usePokerShotHomeStore()

  // Refetch data when tab changes by resetting filters to default
  useEffect(() => {
    // For current section
    setFilterType(DEFAULT_SECTION)
    // For last week/last month section
    lastSectionSetFilterType(getLastWeekSelection(DEFAULT_SECTION))
  }, [selectedTab, isTournament])

  const navigation = useNavigation<NavigationType>()

  const getTimePlayer = useCallback((data) => data?.formattedTimePlayed, [])

  const navigateToSessionDetailsPage = (isTournament) =>
    navigation.navigate(ScreensMap.SessionDetails.name, {
      isTournament,
      tounamentSessionId: tournamentSummaryData?.tour_banner_data?.tournament_id,
      tounamentSessionData: tournamentSummaryData?.tour_banner_data
    })

  const navigateToSessionDetails = useCallback(
    ({ isTournament, isLast, filterData = {} }: { isTournament: boolean; isLast?: boolean; filterData: any }) => {
      navigation.navigate(ScreensMap.GameSessions.name, {
        isTournament,
        preFillFilters: isLast
          ? { ...filters, ...filterData, filterType: lastSectionFilter.filterType === ToggleConstants.last_week ? 'last_week' : 'custom' }
          : filters
      })
    },
    [navigation, tournamentSummaryData, filters, lastSectionFilter]
  )

  const navigateToHandInfo = useCallback(
    (data) => {
      navigation.navigate(ScreensMap.HandInfoScreen.name, {
        handData: data,
        selectedGameType: isTournament ? GAME_TYPES.TOURNAMENT : GAME_TYPES.CASH_GAME,
        isTournament
      })
    },
    [navigation, isTournament]
  )

  const getDateRangeLabel = useCallback((data) => {
    if (data.startDate && data.endDate) {
      return `${moment(data.startDate)?.format('DD MMM\' YY')} - ${
        moment(data.endDate).isSame(moment(), 'day') ? 'Today' : moment(data.endDate)?.format('DD MMM\' YY')
      }`
    }
    return null
  }, [])

  const renderSection = useCallback(
    (isPlayerCurrentDataEmpty, isPlayerLastDataEmpty) =>
      ({ item }: { item: Section }) => {
        if (item.type === 'CURRENT_COMPONENT') {
          if (isLoading) {
            return <ShimmerCardLoader />
          }
          if (isTournament && isTournamentLoading) {
            return <ShimmerCardLoader />
          }
          // if (isPlayerCurrentDataEmpty) {
          //   return (
          //     <View style={styles.SummaryContainer}>
          //       <EmptyMessage message="No data available for the current session." />
          //     </View>
          //   )
          // }
          return (
            <View style={styles.SummaryContainer}>
              <DateSelection
                setSelectedOption={setFilterType}
                openDateSelector={toggleDateSelector}
                selectedOption={filters.filterType}
                dateRangeLabel={getDateRangeLabel(filters)}
              />
              {isTournament
                ? (
                  <HomeDetailCard
                    showTimePlayed={false}
                    showBanner={tournamentSummaryData?.itm_main_event_flag}
                    onPress={() =>
                      navigateToSessionDetails({
                        isTournament: true
                      })
                    }
                    onPressBanner={() => navigateToSessionDetailsPage(isTournament)}
                    timePlayed={getTimePlayer(playerData)}
                    infoBoxes={getTournamentInfoBoxData(tournamentSummaryData)}
                    bannerTitle={TOURNAMENT_BANNER.title}
                    bannerSubTitle={TOURNAMENT_BANNER.subTitle}
                    bannerImage={getImage(TOURNAMENT_BANNER.image)}
                    customBannerTitleStyle={styles.TournamentBannerTitle}
                    customBannerSubTitleStyle={styles.TournamentBannerSubTitle}
                    customBannerImageStyle={styles.TournamentBannerImage}
                    data={tournamentSummaryData}
                    isTournament={isTournament}
                  />
                )
                : (
                  <HomeDetailCard
                    showTimePlayed={true}
                    showBanner={playerData?.supremeHandVisible}
                    onPress={() =>
                      navigateToSessionDetails({
                        isTournament: false
                      })
                    }
                    onPressBanner={() => {
                      navigateToHandInfo(playerData?.supremeHandBannerData)
                    }}
                    timePlayed={getTimePlayer(playerData)}
                    infoBoxes={getCashInfoBoxData(playerData)}
                    bannerTitle={CURRENT_CARD_BANNER.title}
                    bannerSubTitle={CURRENT_CARD_BANNER.subTitle}
                    bannerImage={getImage(CURRENT_CARD_BANNER.image)}
                    showCheckoutButtonInBanner={true}
                    data={playerData}
                    isTournament={isTournament}
                  />
                )}
            </View>
          )
        }

        if (item.type === 'LAST_COMPONENT' && filters.filterType != ToggleConstants.custom) {
          if (isLastLoading) {
            return <ShimmerCardLoader />
          }
          if (isTournament && isTourLastLoading) {
            return <ShimmerCardLoader />
          }
          return (
            <View style={styles.SummaryContainer}>
              <DateSelection isLast={true} selectedOption={filters.filterType} dateRangeLabel={getDateRangeLabel(lastSectionFilter)} />
              {isTournament
                ? (
                  <HomeDetailCard
                    showTimePlayed={false}
                    showBanner={false}
                    onPress={() =>
                      navigateToSessionDetails({
                        isTournament: true,
                        isLast: true,
                        filterData: lastSectionFilter || {}
                      })
                    }
                    timePlayed={getTimePlayer(lastWeekPlayerData)}
                    infoBoxes={getTournamentInfoBoxData(lastWeekTournamentSummaryData)}
                    bannerTitle={TOURNAMENT_BANNER.title}
                    bannerSubTitle={TOURNAMENT_BANNER.subTitle}
                    bannerImage={getImage(CURRENT_CARD_BANNER.image)}
                    customBannerTitleStyle={styles.TournamentBannerTitle}
                    customBannerSubTitleStyle={styles.TournamentBannerSubTitle}
                    customBannerImageStyle={styles.TournamentBannerImage}
                    isTournament={isTournament}
                    isLast
                    data={lastWeekTournamentSummaryData}
                  />
                )
                : (
                  <HomeDetailCard
                    showTimePlayed={true}
                    showBanner={playerData?.megaSplashVisible}
                    onPress={() =>
                      navigateToSessionDetails({
                        isTournament: false,
                        isLast: true,
                        filterData: lastSectionFilter || {}
                      })
                    }
                    onPressBanner={() => {
                      navigateToHandInfo(playerData?.megaSplashBannerData)
                    }}
                    timePlayed={getTimePlayer(lastWeekPlayerData)}
                    infoBoxes={getCashInfoBoxData(lastWeekPlayerData)}
                    bannerTitle={LAST_CARD_BANNER.title}
                    bannerSubTitle={LAST_CARD_BANNER.subTitle}
                    bannerImage={getImage('mega_splash')}
                    showCheckoutButtonInBanner={true}
                    isTournament={isTournament}
                    isLast
                    data={lastWeekPlayerData}
                  />
                )}
              <View style={styles.EmptyView} />
            </View>
          )
        }

        return null
      },
    [
      isLoading,
      setFilterType,
      toggleDateSelector,
      filters,
      isTournament,
      navigateToSessionDetails,
      getTimePlayer,
      playerData,
      getTournamentInfoBoxData,
      tournamentSummaryData,
      navigateToHandInfo,
      isLastLoading,
      lastSectionFilter,
      lastWeekPlayerData,
      lastWeekTournamentSummaryData,
      getDateRangeLabel
    ]
  )

  if (isError) {
    return <NetworkError onRetry={refetch} />
  }

  const isPlayerCurrentDataEmpty = getIsPlayerDataEmpty(playerData)
  const isPlayerLastDataEmpty = getIsPlayerDataEmpty(lastWeekPlayerData)
  const isPlayerCurrentDataEmptyForTournament = getIsPlayerDataEmptyForTournament(tournamentSummaryData)
  const isPlayerLastDataEmptyForTournament = getIsPlayerDataEmptyForTournament(lastWeekTournamentSummaryData)
  if (
    (isPlayerCurrentDataEmpty && isPlayerLastDataEmpty) ||
    (isPlayerCurrentDataEmptyForTournament && isPlayerLastDataEmptyForTournament && isTournament && !isTourLastLoading && !isTournamentLoading)
  ) {
    const message = isTournament ? 'No Tournament sessions recorded yet' : 'No Cash Game sessions recorded yet'
    const subMessage = isTournament
      ? 'Join a tournament to see your progress here'
      : 'Play your first session to start tracking your journey'

    const emptyStateIcon = !isTournament ? 'cash_empty' : 'tournament_empty'
    return (
      <View style={styles.SummaryContainer}>
        <DateSelection
          setSelectedOption={setFilterType}
          openDateSelector={toggleDateSelector}
          selectedOption={filters.filterType}
          dateRangeLabel={getDateRangeLabel(filters)}
        />
        <View style={styles.SectionContainer}>
          <EmptyState emptyStateIcon={emptyStateIcon} message={message} subMessage={subMessage} shouldCenterAligned={true} />
        </View>
      </View>
    )
  }
  return (
    <View style={styles.SectionStyle}>
      <AnimatedFlatList
        data={sections}
        renderItem={renderSection(isPlayerCurrentDataEmpty, isPlayerLastDataEmpty)}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        keyExtractor={(item, index) => `${index}_${item.label}`}
        contentContainerStyle={{ paddingBottom: 150 }}
      />
    </View>
  )
}

export const CashComponentSection = memo(
  CashComponentSectionComponent,
  (prevProps, nextProps) =>
    prevProps.isTournament === nextProps.isTournament &&
    prevProps.scrollY === nextProps.scrollY &&
    prevProps.sections === nextProps.sections
)
