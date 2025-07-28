import React, { useCallback, useEffect } from 'react'
import { View, FlatList } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { NetworkError } from '@poker-shots/components'
import { DateSelection } from '../date-selection/data-selection'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { styles } from './cash-section.style'
import { ToggleConstants, usePokerShotSummaryFilter } from './use-poker-shot-summary-filter'
import { getImage } from '@poker-shots/assets'
import { CashComponentSectionProps, TOURNAMENT_BANNER, DEFAULT_SECTION } from './cash-section-props'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ShimmerCardLoader } from '../../../components/shimmer-cards'
import classes from './cash-section.module.css'
import {
  Section,
  getCashInfoOverviewBoxDataCurrent,
  getCashInfoOverviewBoxDataLast,
  getTournamentInfoOverviewBoxDataCurrent,
  getTournamentInfoOverviewBoxDataLast
} from '../pokershot-home.utils'
import { HomeDetailCardOverview } from '../../../components/DetailCard/home-detail-card-overview.web'
import { usePokerShotHomeStore } from '../../../navigation/pokershots-home-navigator/pokershots-home-navigator'
import { EmptyState } from '../../../components/empty-state'
import {
  getDateRangeLabel,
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
import { SECTIONS } from '../constants'
import { THROTTLE_TIME } from './cash-section.constants'

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'GameSessions'>

export const CashComponentSection: React.FC<CashComponentSectionProps> = ({ sections, isTournament = false }) => {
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
  } = usePokerShotSummaryFilter({ type: isTournament ? 'TOUR' : 'CASH' })

  const { selectedTab } = usePokerShotHomeStore()

  const {
    filters: lastSectionFilter,
    playerData: lastWeekPlayerData,
    tournamentSummaryData: lastWeekTournamentSummaryData,
    isLoading: isLastLoading,
    toggleDateSelector: toogleTourDateSelector,
    setFilterType: lastSectionSetFilterType,
    isTournamentLoading: isTourLastLoading,
    tournamentApiCalled: tournamentLastApiCalled,
    toggleLastDateReset
  } = usePokerShotSummaryFilter({ defaultSelection: getLastWeekSelection(filters.filterType), type: isTournament ? 'TOUR' : 'CASH' })

  const navigation = useNavigation<NavigationType>()

  const getTimePlayer = useCallback((data) => data?.formattedTimePlayed, [])

  useEffect(() => {
    setFilterType(DEFAULT_SECTION)
    lastSectionSetFilterType(getLastWeekSelection(DEFAULT_SECTION))
  }, [selectedTab, isTournament])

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

  const navigateToHandInfo = (data, banner) => {
    const bannerData = data?.bannerData
    const handData = bannerData?.[banner] || {}
    navigation.navigate(ScreensMap.HandInfoScreen.name, { handData, isTournament, isRedirectFromBanner: true })
  }

  const navigateToSessionDetailsPage = (isTournament, banner, data) => {
    const bannerData = data?.bannerData
    const tounamentSessionData = bannerData?.[banner] || {}
    const tournamentId = tounamentSessionData?.tournament_id
    return navigation.navigate(ScreensMap.SessionDetails.name, {
      isTournament,
      tounamentSessionId: tournamentId,
      tounamentSessionData
    })
  }

  const handleTournamentPressForCurrentWeek = (isTournamentData) => () => {
    navigateToSessionDetails({
      isTournament: isTournamentData
    })
  }

  const handleTournamentBannerPressForCurrentWeek = (banner) => {
    navigateToSessionDetailsPage(isTournament, banner, tournamentSummaryData)
  }

  const renderTournamentDataForCurrentWeek = (isTournamentData) => (
    <HomeDetailCardOverview
      showTimePlayed={true}
      onPress={handleTournamentPressForCurrentWeek(isTournamentData)}
      onBannerPress={handleTournamentBannerPressForCurrentWeek}
      timePlayed={getTimePlayer(playerData)}
      infoBoxes={getTournamentInfoOverviewBoxDataCurrent({
        data: tournamentSummaryData
      })}
      navigatePress={navigateToSessionDetails}
      shouldShowInfoIcon={true}
      data={tournamentSummaryData}
      isTournament={isTournament}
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
    <HomeDetailCardOverview
      showTimePlayed={true}
      onBannerPress={handleCashBannerPresForCurrentWeek}
      onPress={handleCashCardPressForCurrentWeek}
      timePlayed={getTimePlayer(playerData)}
      infoBoxes={getCashInfoOverviewBoxDataCurrent({ data: playerData })}
      isTournament={isTournament}
      navigatePress={navigateToSessionDetails}
      shouldShowInfoIcon={true}
      data={playerData}
    />
  )

  const handleLastWeekTournamentPressForLastWeek = () => {
    navigateToSessionDetails({
      isTournament: true,
      isLast: true
    })
  }

  const handleLastWeekTournamentBannerPressForLastWeek = (banner) => {
    navigateToSessionDetailsPage(isTournament, banner, lastWeekTournamentSummaryData)
  }

  const renderTournamentDataForLastWeek = () => (
    <HomeDetailCardOverview
      showTimePlayed={true}
      onBannerPress={handleLastWeekTournamentBannerPressForLastWeek}
      onPress={handleLastWeekTournamentPressForLastWeek}
      timePlayed={getTimePlayer(lastWeekPlayerData)}
      showCheckoutButtonInBanner={true}
      infoBoxes={getTournamentInfoOverviewBoxDataLast({
        data: lastWeekTournamentSummaryData
      })}
      isTournament={isTournament}
      navigatePress={navigateToSessionDetails}
      isLast
      shouldShowInfoIcon={true}
      data={lastWeekTournamentSummaryData}
    />
  )

  const handleLastWeekCashPressForLastWeek = () => {
    navigateToSessionDetails({
      isTournament: false,
      isLast: true
    })
  }

  const handleLastWeekCashBannerPressForLastWeek = (banner) => {
    navigateToHandInfo(lastWeekPlayerData, banner)
  }

  const renderCashDataForLastWeek = () => (
    <HomeDetailCardOverview
      showTimePlayed={true}
      onPress={handleLastWeekCashPressForLastWeek}
      onBannerPress={handleLastWeekCashBannerPressForLastWeek}
      timePlayed={getTimePlayer(lastWeekPlayerData)}
      showCheckoutButtonInBanner={true}
      infoBoxes={getCashInfoOverviewBoxDataLast({ data: lastWeekPlayerData })}
      isTournament={isTournament}
      navigatePress={() => {
        navigateToSessionDetails({
          isTournament: false,
          isLast: true
        })
      }}
      isLast
      shouldShowInfoIcon={true}
      data={lastWeekPlayerData}
    />
  )

  const renderSection = ({ item }: { item: Section }) => {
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
        <View style={styles.SummaryContainer} id="summ-container">
          <DateSelection
            setSelectedOption={setFilterType}
            openDateSelector={toggleDateSelector}
            selectedOption={filters.filterType}
            dateRangeLabel={getDateRangeLabel(filters)}
            containerStyle={styles.DateSelector}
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
          <DateSelection
            isLast={true}
            selectedOption={filters.filterType}
            dateRangeLabel={getDateRangeLabel(lastSectionFilter)}
            containerStyle={styles.DateSelector}
          />
          {lastWeekDataRender}
          <View style={styles.EmptyView} />
        </View>
      )
    }

    return null
  }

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
          <EmptyState emptyStateIcon={emptyStateIcon} message={message} subMessage={subMessage} />
        </View>
      </View>
    )
  }

  return (
    <View style={[styles.SectionContainer, { $$css: true, _: classes.SectionContainer }]}>
      <FlatList
        data={sections}
        renderItem={renderSection}
        scrollEventThrottle={THROTTLE_TIME}
        keyExtractor={keyExtractor}
        contentContainerStyle={sections.length === 1 ? styles.contentContainerStyleForWeb : null}
        style={styles.contentContainerStyleForWeb}
      />
    </View>
  )
}
