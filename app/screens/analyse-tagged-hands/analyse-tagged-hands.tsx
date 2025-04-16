import React, { useState, useRef, useCallback, useMemo } from 'react'
import { View, Text } from 'react-native'
import {
  ScreenHeader,
  HandListingCard,
  CustomFlashList,
  FilterComponent,
  CustomImage,
  CustomInfoBox,
  SortingModalButton,
  CustomTouchableOpacity,
  ListShimmerCardLoader,
  LoaderView,
  ShimmerCardLoader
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
import { ScreensMap } from '@poker-shots/constants'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { ScrollView } from 'react-native-gesture-handler'

const PBLogoComponent = () => <CustomImage source={getImage('pb_logo')} style={styles.FilterItemImage} />

const sortCategoriesList = [
  SORT_CATEGORIES.LATEST_TO_OLDEST,
  SORT_CATEGORIES.OLDEST_TO_LATEST,
  SORT_CATEGORIES.WINNINGS_MAX_TO_MIN,
  SORT_CATEGORIES.WINNINGS_MIN_TO_MAX
]

const ALL_FILTER = {
  name: 'ALL',
  label: 'All',
  leftComponent: null,
  filterItemStyle: null
}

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

const concatAllFilter = (filters) => [ALL_FILTER, ...filters]

export const AnalyseTaggedHands = () => {
  const [selectedSortCategory, setSelectedSortCategory] = useState<SORT_CATEGORIES>(SORT_CATEGORIES.LATEST_TO_OLDEST)
  const [selectedGameType, setSelectedGameType] = useState('cashgame')
  const [selectedFilter, setSelectedFilter] = useState<string[]>([ALL_FILTER.name])
  const [isDataLoading, setIsDataLoading] = useState(false)
  const sortingModalRef = useRef(null)
  const navigation = useNavigation()

  const isFilterChanged = JSON.stringify(selectedSortCategory) !== JSON.stringify('Latest to oldest')
  const isWeb = getIsWeb()

  const fetchAnalyzedTaggedHandsFilters = async (): Promise<AnalyzedTaggedHandsFilterResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour'
    }
    const result = await Api.getAnalyzedTaggedHandsFilters(payload)
    return result?.msg as AnalyzedTaggedHandsFilterResponse
  }

  const fetchAnalyzedTaggedHands = async ({ pageParam }): Promise<AnalyzedTaggedHandsResponse> => {
    const sortingParams = getSortingParams(selectedSortCategory)
    const payload = {
      user_id: AppConfig.userId,
      // filter to be converted to dynamic value when api support enabled
      filter: selectedFilter[0],
      hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour',
      offset: pageParam,
      ...sortingParams
    }
    const result = await Api.getAnalyzedTaggedHands(payload)
    return result?.msg as AnalyzedTaggedHandsResponse
  }

  const { data, isLoading, isFetching, refetch } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: [`analyzed-tagged-hands-filters-${selectedGameType}`],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  const {
    data: analyzedTaggedHandsList,
    isLoading: isHandsLoading,
    fetchNextPage,
    hasNextPage
  } = useInfiniteQuery<AnalyzedTaggedHandsResponse>({
    queryKey: [`analyzed-tagged-hands-${selectedFilter}-${selectedSortCategory}-${selectedGameType}`],
    queryFn: ({ pageParam = 0 }) => fetchAnalyzedTaggedHands({ pageParam }),
    getNextPageParam: (lastPage) => lastPage?.nextOffset ?? undefined,
    initialPageParam: 0
  })

  const getAnalyzedTaggedHandsData = useMemo(() => {
    const analyzedTaggedHands = analyzedTaggedHandsList?.pages.flatMap((page) => page?.records) || []
    return analyzedTaggedHands
  }, [analyzedTaggedHandsList])

  const totalHands = getAnalyzedTaggedHandsData.length

  const renderItem = useCallback(
    (tagsData, isTagsDataLoading) =>
      ({ item, index }): React.ReactElement => {
        const isLastItem = index === tagsData.length - 1
        if (!item) return <></>
        return (
          <View style={isLastItem && !isTagsDataLoading ? styles.LastItemContainer : undefined}>
            <HandListingCard
              data={item}
              showHandPlayIcon={true}
              isWeb={isWeb}
              selectedGameType={selectedGameType}
              screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
            />
          </View>
        )
      },
    []
  )

  const onSortingModalShow = useRef(() => {
    sortingModalRef.current?.show()
    createGAEvent(GA_EVENT_NAMES.SORT_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
  }).current

  const keyExtractor = (item): string => item?.handId || ''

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
  //TODO: [Chirayu] Icons have bg behind
  const ScreenHeaderRightComponent = () => (
    <CustomTouchableOpacity
      style={styles.EditIcon}
      onPress={() => navigation.navigate(ScreensMap.EditDeleteTags.name, { data, isLoading, isFetching, selectedGameType })}
    >
      <SVGS.EditIcon />
    </CustomTouchableOpacity>
  )

  const renderListHeaderComponent = () => (
    <>
      {isHandsLoading
        ? (
          <ShimmerCardLoader />
        )
        : (
          <CustomInfoBox infoBoxes={analyzedHandsInfoBoxData} customInfoBoxesContainerStyle={styles.InfoBoxContinerStyle} />
        )}
      <View style={styles.HandsAndSortButtonContainer}>
        <Text style={styles.HandsText}>{`${AnalyseTaggedHandsStatic.HandsText} (${totalHands})`}</Text>
        <SortingModalButton
          selectedSortCategory={selectedSortCategory}
          onSortingModalShow={onSortingModalShow}
          isFilterChanged={isFilterChanged}
        />
      </View>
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

  const onFilterChange = (filter: string[]) => {
    createGAEvent(GA_EVENT_NAMES.BUTTON_CLICKED, {
      filterName: GA_FILTER_NAME.ANALYSE_TAGGED_HANDS_FILTER,
      filterValue: filter.join(', '),
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
    setSelectedFilter(filter)
  }

  return (
    <>
      <View style={styles.Container}>
        <ScreenHeader title={AnalyseTaggedHandsStatic.screenHeaderTitle} rightComponent={<ScreenHeaderRightComponent />} />
        <View style={styles.FilterContainer}>
          {isLoading
            ? (
              <LoaderView />
            )
            : (
              <FilterComponent
                filterItems={transformAnalyzedTaggedHandsFilters}
                activeFilter={selectedFilter[0]}
                onSelect={onFilterChange}
                onGameTypeChange={updateGameType}
                selectedGameType={selectedGameType}
              />
            )}
        </View>
        <View>{renderListHeaderComponent()}</View>
        <CustomFlashList
          estimatedItemSize={HAND_SESSION_ITEM_HEGHT}
          data={getAnalyzedTaggedHandsData}
          renderItem={renderItem(getAnalyzedTaggedHandsData, isDataLoading)}
          onEndReached={onEndReachedHandListing}
          onEndReachedThreshold={0.5}
          keyExtractor={keyExtractor}
          nestedScrollEnabled={true}
          contentContainerStyle={styles.FlatListContainer}
          ListFooterComponent={renderFooterComponent}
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
