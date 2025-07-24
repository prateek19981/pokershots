import React, { useCallback, memo, useEffect } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { HomeDetailCard, NetworkError } from '@poker-shots/components'
import { DateSelection } from '../date-selection/data-selection'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { styles } from './cash-section.style'
import moment from 'moment'
import { ToggleConstants, usePokerShotSummaryFilter } from './use-poker-shot-summary-filter'
import { DEFAULT_SECTION } from './cash-section-props'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ShimmerCardLoader } from '../../../components/shimmer-cards'
import { Section, getTournamentInfoBoxData, getCashInfoBoxData } from '../pokershot-home.utils'
import Animated, { runOnJS, useAnimatedScrollHandler } from 'react-native-reanimated'
import { GAME_TYPES } from '../../analyse-tagged-hands/analyse-tagged-hands.props'
import { usePokerShotHomeStore } from '../../../navigation/pokershots-home-navigator/pokershots-home-navigator'
import {
  getCurrentGameType,
  getIsPlayerDataEmpty,
  getIsPlayerDataEmptyForTournament,
  getIsSelectedFilterLastWeek,
  getLastWeekSelection,
  getSelectedSection,
  getVisibleBanners
} from './cash-section.helpers'
import { EmptyState } from '../../../components/empty-state'
import { SECTIONS } from '../constants'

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

  const currentGameType = getCurrentGameType(isTournament)

  const {
    filters,
    setFilterType,
    toggleDateSelector,
    playerData,
    tournamentSummaryData,
    isLoading,
    isError,
    refetch,
    isTournamentLoading,
    tournamentApiCalled
  } = usePokerShotSummaryFilter({ type: currentGameType })
  const {
    filters: lastSectionFilter,
    playerData: lastWeekPlayerData,
    tournamentSummaryData: lastWeekTournamentSummaryData,
    isLoading: isLastLoading,
    isTournamentLoading: isTourLastLoading,
    setFilterType: lastSectionSetFilterType,
    tournamentApiCalled: tournamentLastApiCalled,
    toggleLastDateReset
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

  const navigateToSessionDetailsPage = (isTournament, banner, data) => {
    const tournamentBannersData = data?.bannerData || {}
    const tournamentCurrentSessionData = tournamentBannersData?.[banner] || {}
    const tournamentId = tournamentCurrentSessionData?.tournament_id
    return navigation.navigate(ScreensMap.SessionDetails.name, {
      isTournament,
      tounamentSessionId: tournamentId,
      tournamentSessionData: tournamentCurrentSessionData
    })
  }

  const navigateToSessionDetails = useCallback(
    ({ isTournament, isLast, filterData = {} }: { isTournament: boolean; isLast?: boolean; filterData: any }) => {
      const isSelectedFilterLastWeek = getIsSelectedFilterLastWeek(lastSectionFilter)
      const currentFilterType = isSelectedFilterLastWeek ? ToggleConstants.last_week : ToggleConstants.custom
      const prevFilters = isLast ? { ...filters, ...filterData, filterType: currentFilterType } : filters
      navigation.navigate(ScreensMap.GameSessions.name, {
        isTournament,
        preFillFilters: prevFilters
      })
    },
    [navigation, tournamentSummaryData, filters, lastSectionFilter]
  )

  const navigateToHandInfo = useCallback(
    (data, banner) => {
      const updatedData = data?.bannerData[banner]
      navigation.navigate(ScreensMap.HandInfoScreen.name, {
        handData: updatedData,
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

  const visibleBanners = getVisibleBanners(playerData)
  const lastWeekVisibleBanners = getVisibleBanners(lastWeekPlayerData)
  const visibleBannersForTournament = getVisibleBanners(tournamentSummaryData)
  const lastWeekVisibleBannersTournament = getVisibleBanners(lastWeekTournamentSummaryData)

  const renderSection = useCallback(
    ({ item }: { item: Section }) => {
      const isSelectedSectionCurrent = getSelectedSection(item, SECTIONS.CURRENT_COMPONENT)
      const isSelectedSectionLast = getSelectedSection(item, SECTIONS.LAST_COMPONENT)
      if (isSelectedSectionCurrent) {
        const shouldShowLoader = isLoading || (isTournament && (isTournamentLoading || !tournamentApiCalled))
        if (shouldShowLoader) {
          return <ShimmerCardLoader />
        }
        return (
          <View style={styles.SummaryContainer}>
            <DateSelection
              setSelectedOption={setFilterType}
              openDateSelector={toggleDateSelector}
              selectedOption={filters.filterType}
              dateRangeLabel={getDateRangeLabel(filters)}
              toggleLastDateSelector={toggleLastDateReset}
            />
            {isTournament
              ? (
                <HomeDetailCard
                  showTimePlayed={false}
                  onPress={() =>
                    navigateToSessionDetails({
                      isTournament: true
                    })
                  }
                  onPressBanner={(banner) => navigateToSessionDetailsPage(isTournament, banner, tournamentSummaryData)}
                  timePlayed={getTimePlayer(playerData)}
                  infoBoxes={getTournamentInfoBoxData(tournamentSummaryData)}
                  data={tournamentSummaryData}
                  isTournament={isTournament}
                  visibleBanners={visibleBannersForTournament}
                />
              )
              : (
                <HomeDetailCard
                  showTimePlayed={true}
                  onPress={() =>
                    navigateToSessionDetails({
                      isTournament: false
                    })
                  }
                  onPressBanner={(banner) => navigateToHandInfo(playerData, banner)}
                  timePlayed={getTimePlayer(playerData)}
                  infoBoxes={getCashInfoBoxData(playerData)}
                  visibleBanners={visibleBanners}
                  showCheckoutButtonInBanner={true}
                  data={playerData}
                  isTournament={isTournament}
                />
              )}
          </View>
        )
      }

      if (isSelectedSectionLast && filters.filterType != ToggleConstants.custom) {
        const shouldShowLoader = isLoading || (isTournament && (isTourLastLoading || !tournamentLastApiCalled))
        if (shouldShowLoader) {
          return <ShimmerCardLoader />
        }
        return (
          <View style={styles.SummaryContainer}>
            <DateSelection isLast={true} selectedOption={filters.filterType} dateRangeLabel={getDateRangeLabel(lastSectionFilter)} />
            {isTournament
              ? (
                <HomeDetailCard
                  showTimePlayed={false}
                  onPress={() =>
                    navigateToSessionDetails({
                      isTournament: true,
                      isLast: true,
                      filterData: lastSectionFilter || {}
                    })
                  }
                  onPressBanner={(banner) => navigateToSessionDetailsPage(isTournament, banner, lastWeekTournamentSummaryData)}
                  timePlayed={getTimePlayer(lastWeekPlayerData)}
                  infoBoxes={getTournamentInfoBoxData(lastWeekTournamentSummaryData)}
                  isTournament={isTournament}
                  isLast
                  data={lastWeekTournamentSummaryData}
                  visibleBanners={lastWeekVisibleBannersTournament}
                />
              )
              : (
                <HomeDetailCard
                  showTimePlayed={true}
                  onPress={() =>
                    navigateToSessionDetails({
                      isTournament: false,
                      isLast: true,
                      filterData: lastSectionFilter || {}
                    })
                  }
                  onPressBanner={(banner) => navigateToHandInfo(lastWeekPlayerData, banner)}
                  timePlayed={getTimePlayer(lastWeekPlayerData)}
                  infoBoxes={getCashInfoBoxData(lastWeekPlayerData)}
                  visibleBanners={lastWeekVisibleBanners}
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
    (isPlayerCurrentDataEmptyForTournament &&
      isPlayerLastDataEmptyForTournament &&
      isTournament &&
      !isTourLastLoading &&
      !isTournamentLoading)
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
          toggleLastDateSelector={toggleLastDateReset}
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
        renderItem={renderSection}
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
