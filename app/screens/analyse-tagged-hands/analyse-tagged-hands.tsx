import React, { useState, useRef, useCallback, useMemo, useEffect } from 'react'
import { View, Text, FlatList } from 'react-native'
import {
  HandListingCard,
  CustomFlashList,
  FilterComponent,
  CustomImage,
  CustomInfoBox,
  SortingModalButton,
  ListShimmerCardLoader,
  LoaderView,
  ShimmerCardLoader,
  EmptyMessage
} from '@poker-shots/components'
import { styles, HAND_SESSION_ITEM_HEGHT, INFO_BOX_HEIGHT, INFO_BOX_WIDTH } from './analyse-tagged-hands.styles'
import {
  AnalyseTaggedHandsStatic,
  SORT_CATEGORIES,
  AnalyzedTaggedHandsFilterResponse,
  AnalyzedTaggedHandsResponse,
  getAnalyzedInfoBoxData,
  GAME_TYPES
} from './analyse-tagged-hands.props'
import { getImage, SVGS } from '@poker-shots/assets'
import { SortingModal } from '../../components/sorting-modal-button/components'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { getIsWeb } from '@poker-shots/utils'
import { useNavigation } from '@react-navigation/native'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { RivalHandsListingCard } from '../../components/rival-hand-listing-card'

const PBLogoComponent = () => <CustomImage source={getImage('pb_logo')} style={styles.FilterItemImage} />

const sortCategoriesList = [
  SORT_CATEGORIES.LATEST_TO_OLDEST,
  SORT_CATEGORIES.OLDEST_TO_LATEST,
  SORT_CATEGORIES.WINNINGS_MAX_TO_MIN,
  SORT_CATEGORIES.WINNINGS_MIN_TO_MAX
]

const getSortingParams = (selectedValue) => {
  switch (selectedValue) {
    case 'Latest to oldest':
      return {
        sort_by: 'hand_start_time',
        order: 'desc'
      }
    case 'Oldest to latest':
      return {
        sort_by: 'hand_start_time',
        order: 'asc'
      }
    case 'Winnings: Min to Max':
      return {
        sort_by: 'profit_loss',
        order: 'asc'
      }
    case 'Winnings: Max to Min':
      return {
        sort_by: 'profit_loss',
        order: 'desc'
      }
    default:
      return {
        sort_by: 'hand_start_time',
        order: 'desc'
      }
  }
}

const concatAllFilter = (filters) => [...filters]

export const AnalyseTaggedHands = (props) => {
  const {
    selectedGameType,
    setSelectedGameType,
    handleHandsData,
    handleHandsDataFetching,
    tabKey,
    isWinnersSheetVisible,
    setIsWinnersSheetVisible,
    handleWinnerData
  } = props
  const [selectedSortCategory, setSelectedSortCategory] = useState<SORT_CATEGORIES>(SORT_CATEGORIES.LATEST_TO_OLDEST)

  const [selectedFilter, setSelectedFilter] = useState<string[]>([])
  const [isDataLoading, setIsDataLoading] = useState(false)
  const sortingModalRef = useRef(null)
  const [filterVersion, setFilterVersion] = useState(0)
  const navigation = useNavigation()

  const isFilterChanged = JSON.stringify(selectedSortCategory) !== JSON.stringify('Latest to oldest')
  const isWeb = getIsWeb()

  const fetchAnalyzedTaggedHandsFilters = async (): Promise<AnalyzedTaggedHandsFilterResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour',
      is_rival_hand: tabKey === 'rival_hands' ? true : false
    }
    const result = await Api.getAnalyzedTaggedHandsFilters(payload)
    return result?.msg as AnalyzedTaggedHandsFilterResponse
  }

  const fetchAnalyzedTaggedHands = async ({ pageParam }): Promise<AnalyzedTaggedHandsResponse> => {
    const sortingParams = getSortingParams(selectedSortCategory)
    if (selectedFilter[0]) {
      const payload = {
        user_id: AppConfig.userId,
        // filter to be converted to dynamic value when api support enabled
        filter: selectedFilter[0],
        hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour',
        offset: pageParam,
        is_rival_hand: tabKey === 'rival_hands' ? true : false,
        ...sortingParams
      }
      const result = await Api.getAnalyzedTaggedHands(payload)
      return result?.msg as AnalyzedTaggedHandsResponse
    }
  }

  const { data, isLoading, isFetching } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: [`analyzed-tagged-hands-filters-${selectedGameType}-${tabKey}`],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  useEffect(() => {
    setSelectedFilter([data?.[0]?.tag_id])
  }, [data])

  useEffect(() => {
    handleHandsData(data)
    handleHandsDataFetching(isFetching)
  }, [data, handleHandsData, handleHandsDataFetching, isFetching])

  const {
    data: analyzedTaggedHandsList,
    isLoading: isHandsLoading,
    fetchNextPage,
    hasNextPage
  } = useInfiniteQuery<AnalyzedTaggedHandsResponse>({
    queryKey: [`analyzed-tagged-hands-${selectedFilter}-${selectedSortCategory}-${selectedGameType}-${tabKey}-${filterVersion}`],
    queryFn: ({ pageParam = 0 }) => fetchAnalyzedTaggedHands({ pageParam }),
    getNextPageParam: (lastPage) => lastPage?.nextOffset ?? undefined,
    initialPageParam: 0
  })

  const getAnalyzedTaggedHandsData = useMemo(() => {
    const analyzedTaggedHands = analyzedTaggedHandsList?.pages.flatMap((page) => page?.records) || []
    return analyzedTaggedHands
  }, [analyzedTaggedHandsList])

  const totalHands = selectedFilter[0] ? analyzedTaggedHandsList?.pages?.[0]?.aggregatedData?.number_of_hands || 0 : 0

  // const renderItem = useCallback(
  //   (tagsData, isTagsDataLoading) =>
  //     ({ item, index }): React.ReactElement => {
  //       const isRivalHand = tabKey === 'rival_hands'
  //       const isLastItem = index === tagsData.length - 1

  //       if (!item) return <></>
  //       return (
  //         <View
  //           style={
  //             isLastItem &&
  //             (!isTagsDataLoading
  //               ? isRivalHand
  //                 ? styles.RivalLastItemContainer
  //                 : styles.LastItemContainer
  //               : isRivalHand
  //               ? styles.RivalLastItemContainer
  //               : undefined)
  //           }
  //         >
  //           {tabKey !== 'rival_hands' ? (
  //             <HandListingCard
  //               data={item}
  //               showHandPlayIcon={true}
  //               isWeb={isWeb}
  //               selectedGameType={selectedGameType}
  //               screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
  //             />
  //           ) : (
  //             <RivalHandsListingCard
  //               data={item}
  //               showHandPlayIcon={true}
  //               isWeb={isWeb}
  //               selectedGameType={selectedGameType}
  //               screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
  //               isWinnersSheetVisible={isWinnersSheetVisible}
  //               setIsWinnersSheetVisible={setIsWinnersSheetVisible}
  //               handleWinnerData={handleWinnerData}
  //             />
  //           )}
  //         </View>
  //       )
  //     },
  //   [tabKey]
  // )

  const onSortingModalShow = useRef(() => {
    sortingModalRef.current?.show()
    createGAEvent(GA_EVENT_NAMES.SORT_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
  }).current

  const keyExtractor = (item, index): string => `${index}` || ''

  const updateSelectedSortCategory = useRef((newSortCategory: SORT_CATEGORIES) => {
    setSelectedSortCategory(newSortCategory)
  }).current

  const updateGameType = (newGameType) => {
    setSelectedGameType(newGameType)
  }

  const onEndReachedHandListing = () => {
    if (hasNextPage && !isHandsLoading) fetchNextPage()
  }

  const analyzedHandsInfoBoxData = getAnalyzedInfoBoxData(
    analyzedTaggedHandsList?.pages[0]?.aggregatedData,
    INFO_BOX_WIDTH,
    INFO_BOX_HEIGHT,
    styles.InfoBoxTitle,
    styles.InfoBoxValue,
    isWeb
  )

  const renderListHeaderComponent = () => (
    <>
      {tabKey !== 'rival_hands' ? (
        isHandsLoading ? (
          <ShimmerCardLoader />
        ) : (
          <CustomInfoBox infoBoxes={analyzedHandsInfoBoxData} customInfoBoxesContainerStyle={styles.InfoBoxContinerStyle} />
        )
      ) : null}
    </>
  )

  const renderFooterComponent = useCallback(() => {
    if (isHandsLoading) {
      setIsDataLoading(true)
      return <ListShimmerCardLoader />
    }
    if (!isHandsLoading && hasNextPage) {
      setIsDataLoading(true)
      return <ListShimmerCardLoader />
    }
    if (!isHandsLoading && !hasNextPage) {
      setIsDataLoading(false)
    }
  }, [hasNextPage, isHandsLoading])

  const transformAnalyzedTaggedHandsFilters = useMemo(() => {
    if (!data?.length) return []

    const filters = data?.map((item) => ({
      name: item?.tag_id,
      label: item?.tag,
      leftComponent: item?.is_internal ? <PBLogoComponent /> : null,
      filterItemStyle: item?.is_internal ? styles.FilterImageItemContainer : null
    }))
    return concatAllFilter(filters)
  }, [data])

  const renderItem = ({ item }) => {
    switch (item.type) {
      case 'header':
        return <View>{renderListHeaderComponent()}</View>

      case 'stickyHeader':
        return (
          <View style={styles.HandsAndSortButtonContainer}>
            <Text style={styles.HandsText}>{`${AnalyseTaggedHandsStatic.HandsText} (${totalHands})`}</Text>
            <SortingModalButton
              selectedSortCategory={selectedSortCategory}
              onSortingModalShow={onSortingModalShow}
              isFilterChanged={isFilterChanged}
            />
          </View>
        )

      case 'hands':
        return (
          <View style={styles.FlatListContainer}>
            <CustomFlashList
              data={getAnalyzedTaggedHandsData.filter(Boolean)}
              renderItem={({ item: sessionItem, index }) => (
                <View
                  key={index}
                  style={
                    index === getAnalyzedTaggedHandsData.length - 1 &&
                    (!isHandsLoading
                      ? tabKey === 'rival_hands'
                        ? styles.RivalLastItemContainer
                        : styles.LastItemContainer
                      : tabKey === 'rival_hands'
                      ? styles.RivalLastItemContainer
                      : undefined)
                  }
                >
                  {tabKey !== 'rival_hands' ? (
                    <HandListingCard
                      data={sessionItem}
                      showHandPlayIcon={selectedGameType === GAME_TYPES.CASH_GAME}
                      isWeb={isWeb}
                      selectedGameType={selectedGameType}
                      screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
                    />
                  ) : (
                    <RivalHandsListingCard
                      data={sessionItem}
                      // change later when cash game replayer fixed for rival hand
                      showHandPlayIcon={false}
                      isWeb={isWeb}
                      selectedGameType={selectedGameType}
                      screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
                      isWinnersSheetVisible={isWinnersSheetVisible}
                      setIsWinnersSheetVisible={setIsWinnersSheetVisible}
                      handleWinnerData={handleWinnerData}
                    />
                  )}
                </View>
              )}
              keyExtractor={keyExtractor}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              ListEmptyComponent={
                isHandsLoading ? null : (
                  <View style={{ paddingBottom: 16, marginBottom: 16 }}>
                    {/* <Text style={{ color: colors.palette.gray90, fontSize: 16, border: '1px solid blue' }}>No Session Found</Text> */}
                    <EmptyMessage message="No Hands Found" />
                  </View>
                )
              }
              onEndReachedThreshold={0.5}
            />
          </View>
        )

      default:
        return null
    }
  }

  const onFilterChange = (filter: string[]) => {
    createGAEvent(GA_EVENT_NAMES.BUTTON_CLICKED, {
      filterName: GA_FILTER_NAME.ANALYSE_TAGGED_HANDS_FILTER,
      filterValue: filter.join(', '),
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
    setSelectedFilter(filter)
    setFilterVersion((prev) => prev + 1)
  }

  return (
    <>
      <View style={styles.Container}>
        {/* <ScreenHeader title={AnalyseTaggedHandsStatic.screenHeaderTitle} rightComponent={<ScreenHeaderRightComponent />} /> */}
        <View style={styles.FilterContainer}>
          {isLoading ? (
            <LoaderView />
          ) : (
            <FilterComponent
              filterItems={transformAnalyzedTaggedHandsFilters}
              activeFilter={selectedFilter[0]}
              onSelect={onFilterChange}
              onGameTypeChange={updateGameType}
              selectedGameType={selectedGameType}
            />
          )}
        </View>
        <FlatList
          data={[{ type: 'header' }, { type: 'stickyHeader' }, { type: 'hands' }]}
          renderItem={renderItem}
          onEndReached={onEndReachedHandListing}
          onEndReachedThreshold={0.5}
          keyExtractor={keyExtractor}
          nestedScrollEnabled={true}
          ListFooterComponent={renderFooterComponent}
          stickyHeaderIndices={[1]}
        />
      </View>
      <SortingModal
        ref={sortingModalRef}
        sortCategoriesList={sortCategoriesList}
        selectedSortCategory={selectedSortCategory}
        updateSelectedSortCategory={updateSelectedSortCategory}
      />
    </>
  )
}
