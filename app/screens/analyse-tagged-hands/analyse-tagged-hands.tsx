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
  GAME_TYPES,
  gameTypeList
} from './analyse-tagged-hands.props'
import { getImage, SVGS } from '@poker-shots/assets'
import { SortingModal } from '../../components/sorting-modal-button/components'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { getIsWeb } from '@poker-shots/utils'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '@poker-shots/constants'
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
  const [selectedGameType, setSelectedGameType] = useState<GAME_TYPES>(GAME_TYPES.CASH_GAME)
  const [isGameTypeModalOpen, setIsGameTypeModalOpen] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState<string[]>([ALL_FILTER.name])
  const sortingModalRef = useRef(null)
  const navigation = useNavigation()
  const isWeb = getIsWeb()

  const fetchAnalyzedTaggedHandsFilters = async (): Promise<AnalyzedTaggedHandsFilterResponse> => {
    const payload = {
      user_id: AppConfig.userId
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
      offset: pageParam,
      ...sortingParams
    }
    const result = await Api.getAnalyzedTaggedHands(payload)
    return result?.msg as AnalyzedTaggedHandsResponse
  }

  const { data, isLoading, isFetching } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: ['analyzed-tagged-hands-filters'],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  const {
    data: analyzedTaggedHandsList,
    isLoading: isHandsLoading,
    fetchNextPage,
    hasNextPage
  } = useInfiniteQuery<AnalyzedTaggedHandsResponse>({
    queryKey: [`analyzed-tagged-hands-${selectedFilter}-${selectedSortCategory}`],
    queryFn: ({ pageParam = 0 }) => fetchAnalyzedTaggedHands({ pageParam }),
    getNextPageParam: (lastPage) => lastPage?.nextOffset ?? undefined,
    initialPageParam: 0
  })

  const getAnalyzedTaggedHandsData = useMemo(() => {
    const analyzedTaggedHands = analyzedTaggedHandsList?.pages.flatMap((page) => page?.records) || []
    return analyzedTaggedHands
  }, [analyzedTaggedHandsList])

  const totalHands = getAnalyzedTaggedHandsData.length

  const renderItem = useCallback(({ item, index }): React.ReactElement => {
    const isLastItem = index === getAnalyzedTaggedHandsData.length - 1
    if (!item) return <></>
    return (
      <View style={isLastItem ? { paddingBottom: 50 } : undefined}>
        <HandListingCard data={item} showHandPlayIcon={true} isWeb={isWeb} />
      </View>
    )
  }, [])

  const onSortingModalShow = useRef(() => {
    sortingModalRef.current?.show()
  }).current

  const keyExtractor = (item): string => item?.handId || ''

  const updateSelectedSortCategory = useRef((newSortCategory: SORT_CATEGORIES) => {
    setSelectedSortCategory(newSortCategory)
  }).current

  const updateGameType = useRef((newGameType: GAME_TYPES) => {
    setSelectedGameType(newGameType)
    setIsGameTypeModalOpen(false)
  }).current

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
      onPress={() => navigation.navigate(ScreensMap.EditDeleteTags.name, { data, isLoading, isFetching })}
    >
      <SVGS.EditIcon />
      {isWeb && <Text style={styles.EditIconText}>{'Edit'}</Text>}
    </CustomTouchableOpacity>
  )

  const renderListHeaderComponent = () => (
    <>
      {isHandsLoading ? (
        <ShimmerCardLoader />
      ) : (
        <CustomInfoBox infoBoxes={analyzedHandsInfoBoxData} customInfoBoxesContainerStyle={styles.InfoBoxContinerStyle} />
      )}
      <View style={styles.HandsAndSortButtonContainer}>
        <Text style={styles.HandsText}>{`${AnalyseTaggedHandsStatic.HandsText} (${totalHands})`}</Text>
        <SortingModalButton selectedSortCategory={selectedSortCategory} onSortingModalShow={onSortingModalShow} />
      </View>
    </>
  )

  const renderFooterComponent = useCallback(() => {
    if (isHandsLoading) {
      return <ListShimmerCardLoader />
    }
    if (!isHandsLoading && hasNextPage) return <ListShimmerCardLoader />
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

  return (
    <>
      <View style={styles.Container}>
        <ScreenHeader title={AnalyseTaggedHandsStatic.screenHeaderTitle} rightComponent={<ScreenHeaderRightComponent />} />
        <View style={styles.FilterContainer}>
          <View>
            <SortingModalButton
              selectedSortCategory={selectedGameType}
              onSortingModalShow={() => setIsGameTypeModalOpen(!isGameTypeModalOpen)}
            />
            {isGameTypeModalOpen && (
              <SortingModal
                sortCategoriesList={gameTypeList}
                selectedSortCategory={selectedGameType}
                updateSelectedSortCategory={updateGameType}
              />
            )}
          </View>
          {isLoading ? (
            <LoaderView />
          ) : (
            <FilterComponent
              filterItems={transformAnalyzedTaggedHandsFilters}
              activeFilter={selectedFilter[0]}
              onSelect={(filter) => setSelectedFilter(filter)}
            />
          )}
        </View>
        <View>{renderListHeaderComponent()}</View>
        <ScrollView>
          <CustomFlashList
            estimatedItemSize={HAND_SESSION_ITEM_HEGHT}
            data={getAnalyzedTaggedHandsData}
            renderItem={renderItem}
            onEndReached={onEndReachedHandListing}
            onEndReachedThreshold={0.5}
            keyExtractor={keyExtractor}
            nestedScrollEnabled={true}
            contentContainerStyle={styles.FlatListContainer}
            ListFooterComponent={renderFooterComponent}
          />

        </ScrollView>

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
