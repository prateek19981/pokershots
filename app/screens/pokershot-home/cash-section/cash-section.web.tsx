import React, { useCallback, useEffect } from 'react'
import { View, FlatList } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { NetworkError } from '@poker-shots/components'
import { DateSelection } from '../date-selection/data-selection'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { styles } from './cash-section.style'
import moment from 'moment'
import { ToggleConstants, usePokerShotSummaryFilter } from './use-poker-shot-summary-filter'
import { getImage } from '@poker-shots/assets'
import { CashComponentSectionProps, CURRENT_CARD_BANNER, TOURNAMENT_BANNER, LAST_CARD_BANNER, DEFAULT_SECTION } from './cash-section-props'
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
import { FILTER_TYPE, usePokerShotHomeStore } from '../../../navigation/pokershots-home-navigator/pokershots-home-navigator'
import { EmptyState } from '../../../components/empty-state'
import { getIsPlayerDataEmpty, getIsPlayerDataEmptyForTournament } from './cash-section.helpers'
import { SECTIONS } from '../constants'

const getLastWeekSelection = (filterType) => {
  if (filterType === ToggleConstants.weekly) {
    return ToggleConstants.last_week
  } else if (filterType === ToggleConstants.monthly) {
    return ToggleConstants.last_month
  } else {
    return ToggleConstants.last_week
  }
}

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
    // For current section
    setFilterType(DEFAULT_SECTION)
    // For last week/last month section
    lastSectionSetFilterType(getLastWeekSelection(DEFAULT_SECTION))
  }, [selectedTab, isTournament])

  const navigateToSessionDetails = ({ isTournament, isLast }: { isTournament: boolean; isLast?: boolean }) =>
    navigation.navigate(ScreensMap.GameSessions.name, {
      isTournament,
      preFillFilters: isLast
        ? { ...lastSectionFilter, filterType: lastSectionFilter.filterType === ToggleConstants.last_week ? 'last_week' : 'custom' }
        : filters
    })

  const getDateRangeLabel = useCallback((data) => {
    if (data.startDate && data.endDate) {
      return `${moment(data.startDate)?.format('DD MMM\' YY')} - ${
        moment(data.endDate).isSame(moment(), 'day') ? 'Today' : moment(data.endDate)?.format('DD MMM\' YY')
      }`
    }
    return null
  }, [])

  const navigateToHandInfo = (data, banner) => {
    const handData = data?.bannerData?.[banner] || {}
    navigation.navigate(ScreensMap.HandInfoScreen.name, { handData, isTournament, isRedirectFromBanner: true })
  }

  const renderSection = ({ item }: { item: Section }) => {
    const navigateToSessionDetailsPage = (isTournament, banner, data) => {
      const tounamentSessionData = data?.bannerData?.[banner] || {}

      return navigation.navigate(ScreensMap.SessionDetails.name, {
        isTournament,
        tounamentSessionId: tounamentSessionData?.tournament_id,
        tounamentSessionData
      })
    }
    if (item.type === SECTIONS.CURRENT_COMPONENT) {
      const shouldShowLoader = isLoading || (isTournament && (isTournamentLoading || !tournamentApiCalled))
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
          {isTournament
            ? (
              <HomeDetailCardOverview
                showTimePlayed={true}
                onPress={() =>
                  navigateToSessionDetails({
                    isTournament: true
                  })
                }
                onBannerPress={(banner) => navigateToSessionDetailsPage(isTournament, banner, tournamentSummaryData)}
                timePlayed={getTimePlayer(playerData)}
                infoBoxes={getTournamentInfoOverviewBoxDataCurrent({
                  data: tournamentSummaryData
                })}
                bannerTitle={TOURNAMENT_BANNER.title}
                bannerSubTitle={TOURNAMENT_BANNER.subTitle}
                bannerImage={getImage(TOURNAMENT_BANNER.image)}
                isTournament={isTournament}
                navigatePress={navigateToSessionDetails}
                shouldShowInfoIcon={true}
                data={tournamentSummaryData}
              />
            )
            : (
              <HomeDetailCardOverview
                showTimePlayed={true}
                onBannerPress={(banner) => navigateToHandInfo(playerData, banner)}
                onPress={() =>
                  navigateToSessionDetails({
                    isTournament: false
                  })
                }
                timePlayed={getTimePlayer(playerData)}
                infoBoxes={getCashInfoOverviewBoxDataCurrent({ data: playerData })}
                isTournament={isTournament}
                navigatePress={navigateToSessionDetails}
                shouldShowInfoIcon={true}
                data={playerData}
              />
            )}
        </View>
      )
    }

    if (item.type === SECTIONS.LAST_COMPONENT && filters.filterType != ToggleConstants.custom) {
      const shouldShowLoader = isLoading || (isTournament && (isTourLastLoading || !tournamentLastApiCalled))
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
          {isTournament
            ? (
              <HomeDetailCardOverview
                showTimePlayed={true}
                onBannerPress={(banner) => navigateToSessionDetailsPage(isTournament, banner, lastWeekTournamentSummaryData)}
                onPress={() =>
                  navigateToSessionDetails({
                    isTournament: true,
                    isLast: true
                  })
                }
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
            : (
              <HomeDetailCardOverview
                showTimePlayed={true}
                onPress={() =>
                  navigateToSessionDetails({
                    isTournament: false,
                    isLast: true
                  })
                }
                onBannerPress={(banner) => navigateToHandInfo(lastWeekPlayerData, banner)}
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
            )}
          <View style={styles.EmptyView} />
        </View>
      )
    }

    return null
  }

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
        keyExtractor={(item, index) => `${index}_${item.label}`}
        contentContainerStyle={sections.length === 1 ? { flex: 1, height: '100%' } : null}
        style={{ flex: 1, height: '100%' }}
      />
    </View>
  )
}
