import React, { useState, useRef, useCallback, useMemo } from 'react'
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
  LoaderView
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
  handsData
} from './analyse-tagged-hands.props'
import { colors } from '@poker-shots/theme'
import { getImage, SVGS } from '@poker-shots/assets'
import { SortingModal } from '../../components/sorting-modal-button/components'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { transformCardMapping } from '@poker-shots/utils'

const PBLogoComponent = () => <CustomImage source={getImage('pb_logo')} style={styles.FilterItemImage} />

const sortCategoriesList = [
  SORT_CATEGORIES.LATEST_TO_OLDEST,
  SORT_CATEGORIES.OLDEST_TO_LATEST,
  SORT_CATEGORIES.WINNINGS_MAX_TO_MIN,
  SORT_CATEGORIES.WINNINGS_MIN_TO_MAX
]

const ANALYSE_TAGGED_HANDS_FILTERS = [
  { label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.ALL, name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.ALL },
  {
    label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.TOP_HAND,
    name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.TOP_HAND,
    leftComponent: <PBLogoComponent />,
    filterItemStyle: styles.FilterImageItemContainer
  },
  {
    label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.FLUSH,
    name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.FLUSH,
    leftComponent: <PBLogoComponent />,
    filterItemStyle: styles.FilterImageItemContainer
  },
  { label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.BEST_HAND, name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.BEST_HAND },
  { label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.BAD_BEAT_GIVEN, name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.BAD_BEAT_GIVEN }
]

const customInfoBoxTitleStyle = styles.InfoBoxTitle
const customInfoBoxValueStyle = styles.InfoBoxValue

const INFO_BOXES: InfoBoxItemInterface[] = [
  {
    value: '10',
    title: 'Number of hands',
    backgroundColor: colors.palette.purpleAFF,
    width: INFO_BOX_WIDTH,
    height: INFO_BOX_HEIGHT,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    value: '₹ 1089',
    title: 'Winning Amount',
    backgroundColor: colors.palette.green9B0,
    width: INFO_BOX_WIDTH,
    height: INFO_BOX_HEIGHT,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    value: '74% & 26%',
    title: 'Winning & Losing Hands',
    backgroundColor: colors.palette.yellowFAF,
    width: INFO_BOX_WIDTH,
    height: INFO_BOX_HEIGHT,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    value: '-38.5BB',
    title: 'Win Rate',
    backgroundColor: colors.palette.redFFC,
    width: INFO_BOX_WIDTH,
    height: INFO_BOX_HEIGHT,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  }
]

export const AnalyseTaggedHands = () => {
  const [selectedSortCategory, setSelectedSortCategory] = useState<SORT_CATEGORIES>(SORT_CATEGORIES.LATEST_TO_OLDEST)
  const sortingModalRef = useRef(null)

  const fetchAnalyzedTaggedHandsFilters = async (): Promise<AnalyzedTaggedHandsFilterResponse> => {
    const payload = {
      user_id: AppConfig.userId
    }
    const result = await Api.getAnalyzedTaggedHandsFilters(payload)
    return result?.msg as AnalyzedTaggedHandsFilterResponse
  }

  const fetchAnalyzedTaggedHands = async ({ pageParam }): Promise<AnalyzedTaggedHandsResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      // filter to be converted to dynamic value when api support enabled
      filter: 'ALL'
      // offset: pageParam
    }
    const result = await Api.getAnalyzedTaggedHands(payload)
    return result?.msg as AnalyzedTaggedHandsResponse
  }

  const { data, isLoading, isError } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: ['analyzed-tagged-hands-filters'],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  const { data: analyzedTaggedHandsList, isLoading: isHandsLoading } = useQuery<AnalyzedTaggedHandsResponse>({
    queryKey: ['analyzed-tagged-hands'],
    queryFn: ({ pageParam = 0 }) => fetchAnalyzedTaggedHands({ pageParam })
  })

  // const {
  //   data: analyzedTaggedHandsList,
  //   isLoading: isHandsLoading,
  //   fetchNextPage,
  //   hasNextPage
  // } = useInfiniteQuery<AnalyzedTaggedHandsResponse>({
  //   queryKey: ['analyzed-tagged-hands'],
  //   queryFn: ({ pageParam = 0 }) => fetchAnalyzedTaggedHands({ pageParam }),
  //   getNextPageParam: (lastPage) => lastPage?.nextOffset ?? undefined,
  //   initialPageParam: 0
  // })

  // const getAnalyzedTaggedHandsData = useMemo(
  //   () => analyzedTaggedHandsList?.pages.flatMap((page) => page?.records) || [],
  //   [analyzedTaggedHandsList]
  // )

  const transformedHandData = useMemo(() => analyzedTaggedHandsList?.records?.map((HandData) => HandData) || [], [analyzedTaggedHandsList])

  const renderItem = useCallback(({ item }): React.ReactElement => {
    if (!item) return <></>
    // const analyzedTaggedHandData = transformHandData(item)
    return <HandListingCard data={item} showHandPlayIcon={true} />
  }, [])

  const onSortingModalShow = useRef(() => {
    sortingModalRef.current?.show()
  }).current

  const keyExtractor = (item): string => item?.handId

  const updateSelectedSortCategory = useRef((newSortCategory: SORT_CATEGORIES) => {
    setSelectedSortCategory(newSortCategory)
  }).current

  // const onEndReachedHandListing = () => {
  //   if (hasNextPage && !isHandsLoading) fetchNextPage()
  // }

  //TODO: [Chirayu] Icons have bg behind
  const ScreenHeaderRightComponent = () => (
    <CustomTouchableOpacity style={styles.EditIcon}>
      <SVGS.EditIcon />
      <Text style={styles.EditIconText}>Edit</Text>
    </CustomTouchableOpacity>
  )

  // const renderFooterComponent = useCallback(() => {
  //   if (isHandsLoading) {
  //     return <ListShimmerCardLoader />
  //   }
  //   if (!isHandsLoading && hasNextPage) return <ListShimmerCardLoader />
  // }, [hasNextPage, isHandsLoading])

  const renderFooterComponent = useCallback(() => {
    if (isHandsLoading) {
      return <ListShimmerCardLoader />
    }
  }, [isHandsLoading])

  const transformAnalyzedTaggedHandsFilters = useMemo(() => {
    if (!data?.length) return []
    return data?.map((item) => ({
      name: item?.tag_id,
      label: item?.tag,
      leftComponent: item?.is_internal ? <PBLogoComponent /> : null,
      filterItemStyle: item?.is_internal ? styles.FilterImageItemContainer : null
    }))
  }, [data])

  return (
    <>
      <View style={styles.Container}>
        <ScreenHeader title={AnalyseTaggedHandsStatic.screenHeaderTitle} rightComponent={<ScreenHeaderRightComponent />} />
        <View style={styles.FilterContainer}>
          {isLoading ? <LoaderView /> : <FilterComponent filterItems={transformAnalyzedTaggedHandsFilters} onSelect={() => {}} />}
        </View>
        <ScrollView>
          <CustomInfoBox infoBoxes={INFO_BOXES} customInfoBoxesContainerStyle={styles.InfoBoxContinerStyle} />
          <View style={styles.HandsAndSortButtonContainer}>
            <Text style={styles.HandsText}>{AnalyseTaggedHandsStatic.HandsText}</Text>
            <SortingModalButton selectedSortCategory={selectedSortCategory} onSortingModalShow={onSortingModalShow} />
          </View>
          {isHandsLoading ? (
            <ListShimmerCardLoader />
          ) : (
            <CustomFlashList
              estimatedItemSize={HAND_SESSION_ITEM_HEGHT}
              data={transformedHandData}
              renderItem={renderItem}
              // onEndReached={onEndReachedHandListing}
              // onEndReachedThreshold={0.5}
              keyExtractor={keyExtractor}
              contentContainerStyle={styles.FlatListContainer}
              ListFooterComponent={renderFooterComponent}
            />
          )}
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
