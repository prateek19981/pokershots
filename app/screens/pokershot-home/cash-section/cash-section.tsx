import React, { useCallback, memo, useEffect } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { HomeDetailCard, NetworkError } from '@poker-shots/components'
import { DateSelection } from '../date-selection/data-selection'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { styles } from './cash-section.style'
import moment from 'moment'
import { ToggleConstants, usePokerShotSummaryFilter } from './use-poker-shot-summary-filter'
import { CashComponentSectionComponentProps, DEFAULT_SECTION } from './cash-section-props'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ShimmerCardLoader } from '../../../components/shimmer-cards'
import { Section, getTournamentInfoBoxData, getCashInfoBoxData } from '../pokershot-home.utils'
import Animated, { runOnJS, useAnimatedScrollHandler } from 'react-native-reanimated'
import { GAME_TYPES } from '../../analyse-tagged-hands/analyse-tagged-hands.props'
import { usePokerShotHomeStore } from '../../../navigation/pokershots-home-navigator/pokershots-home-navigator'
import {
  getCurrentGameType,
  getEmptyStateIcon,
  getIsPlayerDataEmpty,
  getIsPlayerDataEmptyForTournament,
  getIsSelectedFilterLastWeek,
  getLastWeekSelection,
  getMessage,
  getSelectedSection,
  getSubMessage,
  getVisibleBanners
} from './cash-section.helpers'
import { EmptyState } from '../../../components/empty-state'
import { SECTIONS } from '../constants'
import { DATE_FILTER, THROTTLE_TIME } from './cash-section.constants'

const AnimatedFlatList = Animated.FlatList

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'GameSessions'>

const CashComponentSectionComponent = (props: CashComponentSectionComponentProps) => {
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

  useEffect(() => {
    setFilterType(DEFAULT_SECTION)
    lastSectionSetFilterType(getLastWeekSelection(DEFAULT_SECTION))
  }, [selectedTab, isTournament])

  const navigation = useNavigation<NavigationType>()

  const getTimePlayer = useCallback((data) => data?.formattedTimePlayed, [])

  const visibleBanners = getVisibleBanners(playerData)
  const lastWeekVisibleBanners = getVisibleBanners(lastWeekPlayerData)
  const visibleBannersForTournament = getVisibleBanners(tournamentSummaryData)
  const lastWeekVisibleBannersTournament = getVisibleBanners(lastWeekTournamentSummaryData)
  const keyExtractor = (item, index) => `${index}_${item.label}`
  const isPlayerCurrentDataEmpty = getIsPlayerDataEmpty(playerData)
  const isPlayerLastDataEmpty = getIsPlayerDataEmpty(lastWeekPlayerData)
  const isPlayerCurrentDataEmptyForTournament = getIsPlayerDataEmptyForTournament(tournamentSummaryData)
  const isPlayerLastDataEmptyForTournament = getIsPlayerDataEmptyForTournament(lastWeekTournamentSummaryData)
  const isDataEmptyForCashGames = isPlayerCurrentDataEmpty && isPlayerLastDataEmpty
  const isDataEmptyForTournament =
    isPlayerCurrentDataEmptyForTournament &&
    isPlayerLastDataEmptyForTournament &&
    isTournament &&
    !isTourLastLoading &&
    !isTournamentLoading
  const shouldShowEmptyState = isDataEmptyForCashGames || isDataEmptyForTournament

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
    ({ isTournament: isTournamentData, isLast, filterData = {} }: { isTournament?: boolean; isLast?: boolean; filterData?: any }) => {
      const isSelectedFilterLastWeek = getIsSelectedFilterLastWeek(lastSectionFilter)
      const currentFilterType = isSelectedFilterLastWeek ? ToggleConstants.last_week : ToggleConstants.custom
      const prevFilters = isLast ? { ...filters, ...filterData, filterType: currentFilterType } : filters
      navigation.navigate(ScreensMap.GameSessions.name, {
        isTournament: isTournamentData,
        preFillFilters: prevFilters
      })
    },
    [navigation, filters, lastSectionFilter]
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
    const startDate = data?.startDate
    const endDate = data?.endDate
    const shouldShowDate = startDate && endDate
    if (shouldShowDate) {
      const startDateMoment = moment(data.startDate)?.format("DD MMM' YY")
      const isEndDateSameAsToday = moment(data.endDate).isSame(moment(), 'day')
      const endDateMoment = moment(data.endDate)?.format("DD MMM' YY")
      const updatedEndDateMoment = isEndDateSameAsToday ? DATE_FILTER.TODAY : endDateMoment
      return `${startDateMoment} - ${updatedEndDateMoment}`
    }
    return null
  }, [])

  const handleTournamentPressForCurrentWeek = (isTournamentData) => () => {
    navigateToSessionDetails({
      isTournament: isTournamentData
    })
  }

  const handleTournamentBannerPressForCurrentWeek = (banner) => {
    navigateToSessionDetailsPage(isTournament, banner, tournamentSummaryData)
  }

  const renderTournamentDataForCurrentWeek = (isTournamentData) => (
    <HomeDetailCard
      showTimePlayed={false}
      onPress={handleTournamentPressForCurrentWeek(isTournamentData)}
      onPressBanner={handleTournamentBannerPressForCurrentWeek}
      timePlayed={getTimePlayer(playerData)}
      infoBoxes={getTournamentInfoBoxData(tournamentSummaryData)}
      data={tournamentSummaryData}
      isTournament={isTournament}
      visibleBanners={visibleBannersForTournament}
    />
  )

  const handleCashCardPressForCurrentWeek = () => {
    navigateToSessionDetails({
      isTournament: false
    })
  }

  const handleCashBannerPresForCurrentWeek = (banner) => {
    navigateToHandInfo(playerData, banner)
  }

  const renderCashDataForCurrentWeek = () => (
    <HomeDetailCard
      showTimePlayed={true}
      onPress={handleCashCardPressForCurrentWeek}
      onPressBanner={handleCashBannerPresForCurrentWeek}
      timePlayed={getTimePlayer(playerData)}
      infoBoxes={getCashInfoBoxData(playerData)}
      visibleBanners={visibleBanners}
      showCheckoutButtonInBanner={true}
      data={playerData}
      isTournament={isTournament}
    />
  )

  const handleLastWeekTournamentPressForLastWeek = () => {
    navigateToSessionDetails({
      isTournament: true,
      isLast: true,
      filterData: lastSectionFilter || {}
    })
  }

  const handleLastWeekTournamentBannerPressForLastWeek = (banner) => {
    navigateToSessionDetailsPage(isTournament, banner, lastWeekTournamentSummaryData)
  }

  const renderTournamentDataForLastWeek = () => (
    <HomeDetailCard
      showTimePlayed={false}
      onPress={handleLastWeekTournamentPressForLastWeek}
      onPressBanner={handleLastWeekTournamentBannerPressForLastWeek}
      timePlayed={getTimePlayer(lastWeekPlayerData)}
      infoBoxes={getTournamentInfoBoxData(lastWeekTournamentSummaryData)}
      isTournament={isTournament}
      isLast
      data={lastWeekTournamentSummaryData}
      visibleBanners={lastWeekVisibleBannersTournament}
    />
  )

  const handleLastWeekCashPressForLastWeek = () => {
    navigateToSessionDetails({
      isTournament: false,
      isLast: true,
      filterData: lastSectionFilter || {}
    })
  }

  const handleLastWeekCashBannerPressForLastWeek = (banner) => {
    navigateToHandInfo(lastWeekPlayerData, banner)
  }

  const renderCashDataForLastWeek = () => (
    <HomeDetailCard
      showTimePlayed={true}
      onPress={handleLastWeekCashPressForLastWeek}
      onPressBanner={handleLastWeekCashBannerPressForLastWeek}
      timePlayed={getTimePlayer(lastWeekPlayerData)}
      infoBoxes={getCashInfoBoxData(lastWeekPlayerData)}
      visibleBanners={lastWeekVisibleBanners}
      showCheckoutButtonInBanner={true}
      isTournament={isTournament}
      isLast
      data={lastWeekPlayerData}
    />
  )

  const renderSection = useCallback(
    ({ item }: { item: Section }) => {
      const isSelectedSectionCurrent = getSelectedSection(item, SECTIONS.CURRENT_COMPONENT)
      const isSelectedSectionLast = getSelectedSection(item, SECTIONS.LAST_COMPONENT)
      const isCutomFilterNotSelected = filters.filterType != ToggleConstants.custom
      const shouldShowLastComponent = isSelectedSectionLast && isCutomFilterNotSelected
      if (isSelectedSectionCurrent) {
        const shouldShowLoader = isLoading || (isTournament && (isTournamentLoading || !tournamentApiCalled))
        const currentWeekDataRender = isTournament ? renderTournamentDataForCurrentWeek(isTournament) : renderCashDataForCurrentWeek()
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
            {currentWeekDataRender}
          </View>
        )
      }

      if (shouldShowLastComponent) {
        const shouldShowLoader = isLoading || (isTournament && (isTourLastLoading || !tournamentLastApiCalled))
        const lastWeekDataRender = isTournament ? renderTournamentDataForLastWeek() : renderCashDataForLastWeek()
        if (shouldShowLoader) {
          return <ShimmerCardLoader />
        }
        return (
          <View style={styles.SummaryContainer}>
            <DateSelection isLast={true} selectedOption={filters.filterType} dateRangeLabel={getDateRangeLabel(lastSectionFilter)} />
            {lastWeekDataRender}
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

  if (shouldShowEmptyState) {
    const message = getMessage(isTournament)
    const subMessage = getSubMessage(isTournament)
    const emptyStateIcon = getEmptyStateIcon(isTournament)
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
        scrollEventThrottle={THROTTLE_TIME}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.contentContainerStyle}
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
