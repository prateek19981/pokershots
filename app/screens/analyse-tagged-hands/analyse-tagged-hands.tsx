import React, { useState, useRef, useCallback, useMemo, useEffect } from 'react'
import { View, Text, ScrollView } from 'react-native'
import {
  ScreenHeader,
  HandListingCard,
  CustomFlashList,
  FilterComponent,
  CustomImage,
  CustomInfoBox,
  InfoBoxItemInterface,
  SortingModalButton,
  CustomTouchableOpacity,
  ListShimmerCardLoader,
  LoaderView,
  ShimmerCardLoader
} from '@poker-shots/components'
import { styles, HAND_SESSION_ITEM_HEGHT, INFO_BOX_HEIGHT, INFO_BOX_WIDTH } from './analyse-tagged-hands.styles'
import {
  AnalyseTaggedHandsStatic,
  ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM,
  ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM,
  SORT_CATEGORIES,
  AnalyzedTaggedHandsFilterResponse,
  AnalyzedTaggedHandsResponse,
  AnalyzedTaggedHands,
  getAnalyzedInfoBoxData
} from './analyse-tagged-hands.props'
import { colors } from '@poker-shots/theme'
import { getImage, SVGS } from '@poker-shots/assets'
import { SortingModal } from '../../components/sorting-modal-button/components'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { Device, transformCardMapping } from '@poker-shots/utils'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '@poker-shots/constants'
import WebHeader from '../../components/web-header'
import { webStyles } from './analyse-tagged-hands.module.styles'
import { HandInfo } from '../hand-info'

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
  const [selectedFilter, setSelectedFilter] = useState<string[]>([ALL_FILTER.name])
  const [handData, setHandData] = useState({})
  const sortingModalRef = useRef(null)
  const navigation = useNavigation()
  const isWeb = Device.isWeb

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

  const { data, isLoading, isError } = useQuery<AnalyzedTaggedHandsFilterResponse>({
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

  const getAnalyzedTaggedHandsData = useMemo(
    () => {
      const analyzedTaggedHands = analyzedTaggedHandsList?.pages.flatMap((page) => page?.records) || []
      setHandData(analyzedTaggedHands?.[0])
      return analyzedTaggedHands },
    [analyzedTaggedHandsList]
  )

  const totalHands = getAnalyzedTaggedHandsData.length

  const onClickHand = (data) => {
    setHandData(data)
  }

  const renderItem = useCallback(({ item }): React.ReactElement => {
    if (!item) return <></>
    return <HandListingCard data={item} showHandPlayIcon={true} isWeb={isWeb} onHandleHandClick={onClickHand} />
  }, [])

  const onSortingModalShow = useRef(() => {
    sortingModalRef.current?.show()
  }).current

  const keyExtractor = (item): string => item?.handId || ''

  const updateSelectedSortCategory = useRef((newSortCategory: SORT_CATEGORIES) => {
    setSelectedSortCategory(newSortCategory)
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
    <CustomTouchableOpacity style={isWeb ? webStyles.EditIcon : styles.EditIcon} onPress={() => navigation.navigate(ScreensMap.EditDeleteTags.name, {data, isLoading, isWeb})}>
      <SVGS.EditIcon />
      <Text style={styles.EditIconText}>{!isWeb ? 'Edit' : 'Edit/Reorder'}</Text>
    </CustomTouchableOpacity>
  )

  const renderListHeaderComponent = () => (
    <>
      {isHandsLoading
        ? (
          <ShimmerCardLoader />
        )
        : (
          <View style={isWeb ? webStyles.InfoBoxContinerStyle : ''}>
            <CustomInfoBox infoBoxes={analyzedHandsInfoBoxData} customInfoBoxesContainerStyle={styles.InfoBoxContinerStyle} isWeb={isWeb} />
          </View>
        )}
      <View style={isWeb ? webStyles.HandsAndSortButtonContainer : styles.HandsAndSortButtonContainer}>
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
        { isWeb ? <WebHeader title={AnalyseTaggedHandsStatic.screenHeaderTitle} rightComponent={<ScreenHeaderRightComponent />}/> : <ScreenHeader title={AnalyseTaggedHandsStatic.screenHeaderTitle} rightComponent={<ScreenHeaderRightComponent />} />}
        <View style={styles.FilterContainer}>
          {isLoading
            ? (
              <LoaderView />
            )
            : (
              <FilterComponent
                filterItems={transformAnalyzedTaggedHandsFilters}
                activeFilter={selectedFilter[0]}
                onSelect={(filter) => setSelectedFilter(filter)}
              />
            )}
        </View>
        <View>
          {renderListHeaderComponent()}
          <View style={isWeb ? webStyles.ItemContainer : ''}>
            <View style={isWeb ? webStyles.HandItemContainer : ''}>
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
            </View>
            {isWeb && handData && <View style={isWeb ? webStyles.HandItemContainer : ''}><HandInfo info={{handData: handData, isWeb}} /></View>}
          </View>
        </View>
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
