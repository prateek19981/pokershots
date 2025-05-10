import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { View, Text } from 'react-native'
import { styles } from './game-sessions.style'
import {
  ScreenHeader,
  FilterButtonsNew,
  HomeDetailCard,
  SessionListingCard,
  CustomFlashList,
  CustomTouchableOpacity
} from '@poker-shots/components'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import {
  FILTERS,
  defaultFilterDetails,
  FilterStore,
  IFilterDetails,
  TournamentSessionsData,
  CashgameSessionsData
} from './game-sessions.props'
import { usePokerShotSummaryFilter } from '../pokershot-home/cash-section/use-poker-shot-summary-filter'
import { Api, AppConfig } from '@poker-shots/services'
import { useInfiniteQuery } from '@tanstack/react-query'
import { SessionData } from '../EVChartsScreen'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { SortingFilterModal } from '../../components/sorting-filter-modal/sorting-filter-modal'
import { IFilterStoreType, useFilterSortingStore } from '../../store/filter-sorting-store'
import { Entypo, SimpleLineIcons } from '@expo/vector-icons'
import { ListShimmerCardLoader, ShimmerCardLoader } from '@poker-shots/components'
import { getTournamentInfoBoxData, getCashInfoBoxData } from '../pokershot-home'
import { ProfitLossChart } from './profit-loss-charts'
import moment from 'moment'
import { Device } from '@poker-shots/utils'
import { Shadow } from 'react-native-shadow-2'
import { HEADER_HEIGHT } from '../../components/screen-header/screen-header.styles'
import { colors } from '@poker-shots/theme'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { SummaryBottomSheet } from './components/summaryBottomSheet'

const INFO_BOX_WIDTH = (Device.screenWidth - 48) / 2
const INFO_BOX_HEIGHT = 85

const useFilterStore = create<FilterStore>()(
  immer((set) => ({
    filterDetails: defaultFilterDetails,
    applyFilter: (filter: Partial<IFilterDetails>) =>
      set((state) => {
        state.filterDetails = {
          today: false,
          yesterday: false,
          weekly: false,
          last_week: false,
          custom: false,
          ...filter
        }
      })
  }))
)

const MyCustomHeader = ({
  sessionCount,
  filterCount = 0,
  showFilters
}: {
  sessionCount?: number
  filterCount?: number
  showFilters?: () => void
}): React.ReactElement => {
  const isFilterActive = filterCount > 0

  const onPressFilterButton = () => {
    if (showFilters) {
      showFilters()
      createGAEvent(GA_EVENT_NAMES.FILTER_BUTTON_CLICKED, {
        screenName: GA_SCREEN_NAMES.CASH_GAME
      })
    }
  }

  return (
    <View style={styles.HeaderContainer}>
      <Text style={styles.HeaderTitle}>{`Sessions (${sessionCount})`}</Text>
      <CustomTouchableOpacity onPress={onPressFilterButton}>
        <View style={[styles.FilterButton, isFilterActive && styles.ActiveFilterButton]}>
          <SimpleLineIcons
            name="equalizer"
            size={15}
            style={[styles.FilterEqualizerButton, isFilterActive && styles.ActiveFilterEqualizerButton]}
          />
          {isFilterActive && (
            <View style={styles.FilterCountContainer}>
              <Text style={styles.FilterCountText}>{filterCount}</Text>
            </View>
          )}
          <Text style={[styles.FilterLabel, isFilterActive && styles.ActiveFilterLabel]}>Filter</Text>
          {isFilterActive && <Entypo name="circle-with-cross" size={20} style={styles.CrossIcon} />}
        </View>
      </CustomTouchableOpacity>
    </View>
  )
}

const getFilterParams = (filterSortingDetails: IFilterStoreType, isTournament) => {
  const { sortKey, order, stakes, gameType } = filterSortingDetails.getRequestParams(isTournament)
  return {
    sortKey: sortKey,
    order: order,
    filter: { name: 'stakes', value: stakes },
    minigames_type_id: gameType
  }
}

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'SessionDetails'>

interface IGameSessions {
  route: {
    params: {
      isTournament: boolean
      tournamentSummaryData?: any
      preFillFilters?: any
    }
  }
}

export const GameSessions: React.FC<IGameSessions> = ({ route }) => {
  const { isTournament, tournamentSummaryData, preFillFilters } = route?.params || {}
  const filterSortingDetails = useFilterSortingStore()
  const navigation = useNavigation<NavigationType>()
  const [isEVchartClicked, setIsEVchartClicked] = useState(false)
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [showSummaryBottomSheet, setShowSummaryBottomSheet] = useState(false)
  const { filters, setFilterType, playerData, isLoading } = usePokerShotSummaryFilter({
    defaultSelection: preFillFilters.filterType,
    defaultStartDate: preFillFilters.startDate,
    defaultEndDate: preFillFilters.endDate
  })
  const sessionEndTime = playerData?.sessionEndTime

  const [isExpanded, setIsExpanded] = useState(false)

  const onClickExpanded = (value, isEvChart) => {
    navigation.navigate(ScreensMap.FullScreenChart.name, {
      startDate: filters.startDate,
      endDate: filters.endDate,
      isTournament,
      handsCount,
      totalSessionsCount,
      setIsExpanded,
      isEVchartClicked: isEvChart,
      onClickShrink,
      sessionEndTime,
      tooltipLabelKey: 'game_session'
    })
    setIsExpanded(value)
  }

  const onClickShrink = (data) => {
    setIsEVchartClicked(data)
  }

  const sessionsInfoBoxData = isTournament
    ? getTournamentInfoBoxData(tournamentSummaryData, INFO_BOX_WIDTH, INFO_BOX_HEIGHT, styles.InfoBoxTitle, styles.InfoBoxValue)
    : getCashInfoBoxData(playerData, INFO_BOX_WIDTH, INFO_BOX_HEIGHT, styles.InfoBoxTitle, styles.InfoBoxValue)
  const filterParams = useMemo(() => getFilterParams(filterSortingDetails, isTournament), [filterSortingDetails])

  const fetchCashgameSessions = async ({ pageParam }): Promise<CashgameSessionsData> => {
    const result = await Api.getCashgameSessions({
      start_date: filters.startDate ?? preFillFilters.startDate,
      end_date: filters.endDate ?? preFillFilters.endDate,
      user_id: AppConfig.userId,
      offset: pageParam,
      limit: 10,
      ...filterParams
    })
    return result?.msg[0] as CashgameSessionsData
  }

  const fetchTournamentSessions = async ({ pageParam }): Promise<TournamentSessionsData> => {
    const { order, gameType, sortKey, stakes } = filterSortingDetails.getRequestParams(isTournament)
    const result = await Api.getTournamentSessions({
      start_date: filters.startDate ?? preFillFilters.startDate,
      end_date: filters.endDate ?? preFillFilters.endDate,
      user_id: AppConfig.userId,
      from: 0,
      size: 10,
      sortkey: sortKey,
      stakes,
      gameType,
      order
    })

    return (result?.msg as TournamentSessionsData) || []
  }

  const {
    data: gameSessionsList,
    isLoading: isSessionsLoading,
    fetchNextPage,
    hasNextPage
  } = useInfiniteQuery<CashgameSessionsData>({
    queryKey: [`cashgame-sessions-${filters.startDate}-${filters.endDate}`, JSON.stringify(filterParams)],
    queryFn: ({ pageParam = 0 }) => fetchCashgameSessions({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      const totalCount = lastPage?.sessionCount
      const nextOffset = allPages?.flatMap((page) => page.records).length
      return nextOffset < totalCount ? nextOffset : undefined
    },
    initialPageParam: 0,
    enabled: !isTournament
  })

  const {
    data: tournamentSessionsList,
    isLoading: isTournamentSessionsLoading,
    fetchNextPage: fetchNextTournamentPage,
    hasNextPage: hasNextTournamentPage
  } = useInfiniteQuery({
    queryKey: [`tournament-sessions-${filters.startDate}-${filters.endDate}`, JSON.stringify(filterParams)],
    queryFn: ({ pageParam = 0 }) => fetchTournamentSessions({ pageParam }),
    getNextPageParam: (lastPage, allPages) => {
      const totalCount = lastPage?.rec_count
      const nextOffset = allPages?.flatMap((page) => page?.record).length
      return nextOffset < totalCount ? nextOffset : undefined
    },
    initialPageParam: 0,
    enabled: isTournament
  })

  const handsCount = useMemo(() => gameSessionsList?.pages?.[0]?.totalHandsCount || 0, [gameSessionsList?.pages])

  const adjustedFilters = useMemo(() => {
    const baseFilters = FILTERS
    if (preFillFilters.filterType !== 'custom' && preFillFilters.filterType !== 'monthly' && preFillFilters.filterType !== 'last_month') {
      // Filter out the 'Custom' item if filterType is not 'custom'
      return baseFilters.filter((filter) => filter.key !== 'custom')
    }

    // Return the full array if filterType is 'custom'
    return baseFilters.map((filter) =>
      filter.key === 'custom'
        ? {
            ...filter,
            title: `${moment(preFillFilters.startDate)?.format("DD MMM' YY")} - ${
              moment(preFillFilters.endDate).isSame(moment(), 'day') ? 'Today' : moment(preFillFilters.endDate)?.format("DD MMM' YY")
            }`
          }
        : filter
    )
  }, [preFillFilters])

  const { filterDetails, applyFilter } = useFilterStore()

  useEffect(() => {
    // Change the filter details when the component loads
    if (!preFillFilters.filterType.indexOf('month')) {
      applyFilter({ custom: true })
    } else {
      applyFilter({ [preFillFilters.filterType]: true })
    }
  }, [applyFilter])

  useEffect(() => {
    const selectedFilter: any = Object.entries(filterDetails)
      .filter(([key, value]) => value === true) // Filter key-value pairs where value is true
      .map(([key]) => key) // Extract the keys
      .join(', ')
    setFilterType(selectedFilter)
  }, [filterDetails])

  const onSessionListItemPressed = useCallback(
    (data, currentFilters, endTime) => () => {
      createGAEvent(GA_EVENT_NAMES.SESSION_CARD_CLICKED, {
        screenName: isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME
      })
      navigation.navigate(ScreensMap.SessionDetails.name, {
        isTournament,
        sessionData: JSON.stringify(data),
        start_date: currentFilters.startDate ?? preFillFilters.startDate,
        end_date: currentFilters.endDate ?? preFillFilters.endDate,
        sessionEndTime: endTime
      })
    },
    []
  )

  const onEndReachedHandListing = () => {
    if (isTournament && hasNextTournamentPage && !isTournamentSessionsLoading) {
      fetchNextTournamentPage()
    } else if (hasNextPage && !isSessionsLoading) {
      fetchNextPage()
    }
  }

  const handleInfoClick = () => {
    setShowSummaryBottomSheet(true)
  }

  const renderItemSeperator = (): React.ReactElement => <View style={styles.ItemSeperator} />

  const gameSessionData = useMemo(() => {
    if (isTournament) {
      return tournamentSessionsList?.pages[0] || []
    }
    return gameSessionsList?.pages?.flatMap((page) => page?.records) || []
  }, [isTournament, tournamentSessionsList, gameSessionsList])

  const totalSessionsCount = useMemo(() => {
    if (isTournament) {
      return tournamentSessionsList?.pages[0]?.length || 0
    }
    return gameSessionsList?.pages?.[0]?.sessionCount || 0
  }, [isTournament, tournamentSessionsList, gameSessionsList])

  // const renderItemSession =
  //   (data, isDataFetching) =>
  //   ({ item, index }: { item: SessionData; index: number }): React.ReactElement => {
  //     const isLastItem = index === data.length - 1
  //     return (
  //       <View style={[styles.ListComponent, isLastItem && !isDataFetching && styles.LastItemContainer]}>
  //         {!!item && (
  //           <SessionListingCard
  //             data={item}
  //             isTournament={isTournament}
  //             onItemPresss={onSessionListItemPressed(item, filters, sessionEndTime)}
  //           />
  //         )}
  //       </View>
  //     )
  //   }

  const renderItem = ({ item }) => {
    switch (item.type) {
      case 'homeDetails':
        return (
          <View style={styles.ListHeaderContainer}>
            {HomeDetailComponent}
            <ProfitLossChart
              startDate={filters.startDate}
              endDate={filters.endDate}
              isTournament={isTournament}
              handsCount={handsCount}
              sessionCount={totalSessionsCount}
              shouldShowHandsLabel={false}
              onHandleExpand={onClickExpanded}
              isExpanded={false}
              isEVchartClicked={isEVchartClicked}
              sessionEndTime={sessionEndTime}
              tooltipLabelKey="game_session"
            />
          </View>
        )

      case 'stickyHeader':
        return (
          <MyCustomHeader
            sessionCount={totalSessionsCount}
            filterCount={filterSortingDetails?.numberOfFilters?.()}
            showFilters={filterSortingDetails.showFilters}
          />
        )

      case 'session':
        return (
          <View style={styles.SessionsList}>
            {gameSessionData?.map((sessionItem, index) =>
              !sessionItem ? (
                <></>
              ) : (
                <View
                  key={index}
                  style={[styles.ListComponent, index === gameSessionData.length - 1 && !isDataLoading && styles.LastItemContainer]}
                >
                  <SessionListingCard
                    data={sessionItem}
                    isTournament={isTournament}
                    onItemPresss={onSessionListItemPressed(sessionItem, filters, sessionEndTime)}
                  />
                </View>
              )
            )}
          </View>
        )

      default:
        return null
    }
  }

  const HomeDetailComponent = isLoading ? (
    <ShimmerCardLoader />
  ) : (
    <HomeDetailCard
      showTimePlayed={false}
      infoBoxes={sessionsInfoBoxData}
      showHomeDetailsContainer={false}
      customHomeDetailCardStyle={styles.Padding}
      boxContainerStyle={{ flex: 1 }}
      shouldShowHeader={true}
      handleInfoClick={handleInfoClick}
    />
  )

  // const renderListHeaderComponents = () => (
  //   <>
  //     <View style={styles.ListHeaderContainer}>
  //       {HomeDetailComponent}
  //       <ProfitLossChart
  //         startDate={filters.startDate}
  //         endDate={filters.endDate}
  //         isTournament={isTournament}
  //         handsCount={handsCount}
  //         sessionCount={totalSessionsCount}
  //         shouldShowHandsLabel={false}
  //         onHandleExpand={onClickExpanded}
  //         isExpanded={false}
  //         isEVchartClicked={isEVchartClicked}
  //         sessionEndTime={sessionEndTime}
  //       />
  //     </View>
  //     <View>
  //       <MyCustomHeader
  //         sessionCount={totalSessionsCount}
  //         filterCount={filterSortingDetails?.numberOfFilters?.()}
  //         showFilters={filterSortingDetails.showFilters}
  //       />
  //     </View>
  //   </>
  // )

  const renderFooterComponent = useCallback(() => {
    if (isSessionsLoading || isTournamentSessionsLoading) {
      setIsDataLoading(true)
      return <ListShimmerCardLoader />
    }
    if ((!isSessionsLoading && hasNextPage) || (!isTournamentSessionsLoading && hasNextTournamentPage)) {
      setIsDataLoading(true)
      return <ListShimmerCardLoader />
    }
    if ((!isSessionsLoading && !hasNextPage) || (!isTournamentSessionsLoading && !hasNextTournamentPage)) {
      setIsDataLoading(false)
    }
  }, [hasNextPage, hasNextTournamentPage, isSessionsLoading, isTournamentSessionsLoading])

  const handleFilterClick = (filter) => {
    if (!filterSortingDetails.isVisible) {
      applyFilter(filter)
    }
  }

  return (
    <View style={styles.mainContainer}>
      <ScreenHeader title={isTournament ? 'Tournaments' : 'Cash Game Sessions'} />
      <View style={styles.container}>
        <Shadow
          distance={26} // Controls shadow intensity
          startColor={colors.palette.gray00} // Shadow color with opacity
          finalColor={colors.palette.white00} // Fades to transparent
          offset={[20, -15]} // X and Y offsets
          radius={8}
          style={styles.Width}
        >
          <View
            style={[
              styles.FilterContainer,
              (filterSortingDetails.isVisible || showSummaryBottomSheet) && styles.DisabledFilterContainer // Add a styles for disabled state
            ]}
          >
            <FilterButtonsNew
              filters={adjustedFilters}
              filterDetails={filterDetails}
              showViewAll={false}
              applyFilter={handleFilterClick}
              filterName={GA_FILTER_NAME.PERIOD}
              screenName={isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME}
            />
          </View>
        </Shadow>
      </View>
      <CustomFlashList
        data={[
          // {type: 'filters'},
          { type: 'homeDetails' },
          { type: 'stickyHeader' },
          { type: 'session' }
        ]}
        // data={gameSessionData}
        renderItem={renderItem}
        estimatedItemSize={150}
        keyExtractor={(_, index) => index.toString()}
        ItemSeparatorComponent={renderItemSeperator}
        onEndReached={onEndReachedHandListing}
        contentContainerStyle={styles.FlatListContainer}
        onEndReachedThreshold={0.5}
        nestedScrollEnabled={true}
        // ListHeaderComponent={renderListHeaderComponents}
        ListFooterComponent={renderFooterComponent}
        stickyHeaderIndices={[1]}
      />
      <SortingFilterModal
        isVisible={filterSortingDetails.isVisible}
        filterDetails={filterSortingDetails}
        onModalClose={filterSortingDetails.hideFilters}
      />
      <SummaryBottomSheet
        isVisible={showSummaryBottomSheet}
        onClose={() => setShowSummaryBottomSheet(false)}
        isTournament={isTournament}
        title="Summary details"
      />
    </View>
  )
}
