import React, { useCallback, memo } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { HomeDetailCard, NetworkError } from '@poker-shots/components'
import { DateSelection } from '../date-selection/data-selection'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { styles } from './cash-section.style'
import moment from 'moment'
import { ToggleConstants, usePokerShotSummaryFilter } from './use-poker-shot-summary-filter'
import { getImage } from '@poker-shots/assets'
import { CURRENT_CARD_BANNER, TOURNAMENT_BANNER, LAST_CARD_BANNER } from './cash-section-props'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ShimmerCardLoader } from '../../../components/shimmer-cards'
import { Section, getTournamentInfoBoxData, getCashInfoBoxData } from '../pokershot-home.utils'
import Animated, { useAnimatedScrollHandler } from 'react-native-reanimated'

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
}

const CashComponentSectionComponent = (props: Props) => {
  const { sections, isTournament = false, scrollY } = props

  console.log('component rendered')

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y
    }
  })

  const { filters, setFilterType, toggleDateSelector, playerData, tournamentSummaryData, isLoading, isError, refetch } =
    usePokerShotSummaryFilter()
  const {
    filters: lastSectionFilter,
    playerData: lastWeekPlayerData,
    tournamentSummaryData: lastWeekTournamentSummaryData,
    isLoading: isLastLoading
  } = usePokerShotSummaryFilter({ defaultSelection: getLastWeekSelection(filters.filterType), isTournament })

  const navigation = useNavigation<NavigationType>()

  const getTimePlayer = useCallback((data) => data?.formattedTimePlayed, [])

  const navigateToSessionDetailsPage = (isTournament) =>
    navigation.navigate(ScreensMap.SessionDetails.name, {
      isTournament,
      tounamentSessionId: tournamentSummaryData?.tour_banner_data?.tournament_id
    })

  const navigateToSessionDetails = ({ isTournament, isLast }: { isTournament: boolean; isLast?: boolean }) =>
    navigation.navigate(ScreensMap.GameSessions.name, {
      isTournament,
      tournamentSummaryData,
      preFillFilters: isLast
        ? { ...filters, filterType: filters.filterType === ToggleConstants.weekly ? 'last_week' : 'last_month' }
        : filters
    })

  const navigateToHandInfo = useCallback(
    (data) => {
      navigation.navigate(ScreensMap.HandInfoScreen.name, { handData: data, isTournament })
    },
    [navigation, isTournament]
  )

  const getDateRangeLabel = useCallback((data) => {
    if (data.startDate && data.endDate) {
      return `${moment(data.startDate)?.format("DD MMM' YY")} - ${
        moment(data.endDate).isSame(moment(), 'day') ? 'Today' : moment(data.endDate)?.format("DD MMM' YY")
      }`
    }
    return null
  }, [])

  const renderSection = useCallback(
    ({ item }: { item: Section }) => {
      if (item.type === 'CURRENT_COMPONENT') {
        if (isLoading) {
          return <ShimmerCardLoader />
        }
        return (
          <View style={styles.SummaryContainer}>
            <DateSelection
              setSelectedOption={setFilterType}
              openDateSelector={toggleDateSelector}
              selectedOption={filters.filterType}
              dateRangeLabel={getDateRangeLabel(filters)}
            />
            {isTournament ? (
              <HomeDetailCard
                showTimePlayed={false}
                showBanner={true}
                onPress={() =>
                  navigateToSessionDetails({
                    isTournament: true
                  })
                }
                timePlayed={getTimePlayer(playerData)}
                infoBoxes={getTournamentInfoBoxData(tournamentSummaryData)}
                bannerTitle={TOURNAMENT_BANNER.title}
                bannerSubTitle={TOURNAMENT_BANNER.subTitle}
                bannerImage={getImage(TOURNAMENT_BANNER.image)}
                customBannerTitleStyle={styles.TournamentBannerTitle}
                customBannerSubTitleStyle={styles.TournamentBannerSubTitle}
                customBannerImageStyle={styles.TournamentBannerImage}
              />
            ) : (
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
              />
            )}
          </View>
        )
      }
      return (
        <View style={styles.SummaryContainer}>
          <DateSelection
            setSelectedOption={setFilterType}
            openDateSelector={toggleDateSelector}
            selectedOption={filters.filterType}
            dateRangeLabel={getDateRangeLabel(filters)}
          />
          {isTournament ? (
            <HomeDetailCard
              showTimePlayed={false}
              showBanner={tournamentSummaryData?.itm_main_event_flag}
              onPress={() =>
                navigateToSessionDetails({
                  isTournament: true
                })
              }
              timePlayed={getTimePlayer(playerData)}
              infoBoxes={getTournamentInfoBoxData(tournamentSummaryData)}
              bannerTitle={TOURNAMENT_BANNER.title}
              bannerSubTitle={TOURNAMENT_BANNER.subTitle}
              bannerImage={getImage(TOURNAMENT_BANNER.image)}
              customBannerTitleStyle={styles.TournamentBannerTitle}
              customBannerSubTitleStyle={styles.TournamentBannerSubTitle}
              customBannerImageStyle={styles.TournamentBannerImage}
            />
          ) : (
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
            />
          )}
        </View>
      )
    }

      if (item.type === 'LAST_COMPONENT' && filters.filterType != ToggleConstants.custom) {
        if (isLastLoading) {
          return <ShimmerCardLoader />
        }
        return (
          <View style={styles.SummaryContainer}>
            <DateSelection isLast={true} selectedOption={filters.filterType} dateRangeLabel={getDateRangeLabel(lastSectionFilter)} />
            {isTournament ? (
              <HomeDetailCard
                showTimePlayed={false}
                showBanner={true}
                onPress={() =>
                  navigateToSessionDetails({
                    isTournament: true,
                    isLast: true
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
              />
            ) : (
              <HomeDetailCard
                showTimePlayed={true}
                showBanner={playerData?.megaSplashVisible}
                onPress={() =>
                  navigateToSessionDetails({
                    isTournament: false,
                    isLast: true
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
              />
            )}
            <View style={styles.EmptyView} />
          </View>
        )
      }
      return (
        <View style={styles.SummaryContainer}>
          <DateSelection isLast={true} selectedOption={filters.filterType} dateRangeLabel={getDateRangeLabel(lastSectionFilter)} />
          {isTournament ? (
            <HomeDetailCard
              showTimePlayed={false}
              showBanner={tournamentSummaryData?.itm_main_event_flag}
              onPress={() =>
                navigateToSessionDetails({
                  isTournament: true,
                  isLast: true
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
            />
          ) : (
            <HomeDetailCard
              showTimePlayed={true}
              showBanner={playerData?.megaSplashVisible}
              onPress={() =>
                navigateToSessionDetails({
                  isTournament: false,
                  isLast: true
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

  return (
    <View>
      <AnimatedFlatList
        data={sections}
        renderItem={renderSection}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        keyExtractor={(item, index) => `${index}_${item.label}`}
        contentContainerStyle={{ paddingBottom: 100 }}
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
