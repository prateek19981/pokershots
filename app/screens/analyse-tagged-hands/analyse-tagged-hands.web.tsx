import React, { useState, useRef, useCallback, useMemo, useEffect } from 'react'
import { View, Text, ScrollView, FlatList, Animated } from 'react-native'
import {
  HandListingCard,
  FilterComponent,
  CustomImage,
  CustomInfoBox,
  SortingModalButton,
  ListShimmerCardLoader,
  LoaderView,
  ShimmerCardLoader
} from '@poker-shots/components'
import { styles, HAND_SESSION_ITEM_HEGHT, INFO_BOX_HEIGHT, INFO_BOX_WIDTH } from './analyse-tagged-hands.styles'
import {
  AnalyseTaggedHandsStatic,
  SORT_CATEGORIES,
  GAME_TYPES,
  AnalyzedTaggedHandsResponse,
  getAnalyzedInfoBoxData
} from './analyse-tagged-hands.props'
import { getImage } from '@poker-shots/assets'
import { SortingModal } from '../../components/sorting-modal-button/components'
import { useInfiniteQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { getIsWeb } from '@poker-shots/utils'
import { webStyles } from './analyse-tagged-hands.module.styles'
import { HandInfo } from '../hand-info'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { RivalHandsListingCard } from '../../components/rival-hand-listing-card'
import { useCollapsibleHeader } from './hooks/useCollapsibleHeader'
import { ANALYSED_TAG_HAND_TABS } from './analyse-tagged-hands-wrapper.web'
import { Dimensions } from 'react-native'
import { EmptyState } from '../../components/empty-state'

const screenHeight = Dimensions.get('window').height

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
    activeTab,
    setIsWinnersSheetVisible,
    handleWinnerData,
    onClickHandId,
    isDataLoading,
    onBookmarkClick,
    data,
    setSenseiParams
  } = props
  const [selectedSortCategory, setSelectedSortCategory] = useState<SORT_CATEGORIES>(SORT_CATEGORIES.LATEST_TO_OLDEST)
  const [selectedFilter, setSelectedFilter] = useState<string[]>([])
  const [handData, setHandData] = useState({})
  const isWeb = getIsWeb()
  const [isSortModalOpen, setIsSortModalOpen] = useState(false)
  const sortButtonRef = useRef(null)
  const { animatedHeaderStyle, onScroll } = useCollapsibleHeader(160) // or dynamic height

  const onCloseSortModal = () => {
    setIsSortModalOpen(false)
  }

  const toggleSortModal = () => {
    createGAEvent(GA_EVENT_NAMES.SORT_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
    setIsSortModalOpen(!isSortModalOpen)
  }

  const fetchAnalyzedTaggedHands = async ({ pageParam }): Promise<AnalyzedTaggedHandsResponse> => {
    const sortingParams = getSortingParams(selectedSortCategory)
    const payload = {
      user_id: AppConfig.userId,
      // filter to be converted to dynamic value when api support enabled
      filter: selectedFilter[0],
      hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour',
      offset: pageParam,
      is_rival_hand: activeTab === ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? true : false,
      ...sortingParams
    }
    const result = await Api.getAnalyzedTaggedHands(payload)
    return result?.msg as AnalyzedTaggedHandsResponse
  }

  useEffect(() => {
    setSelectedFilter([data?.[0]?.tag_id])
  }, [data])

  useEffect(() => {
    setSenseiParams({
      info: {
        handData: handData,
        selectedGameType,
        isTournament: selectedGameType === GAME_TYPES.TOURNAMENT
      },
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS,
      customContainerStyle: webStyles.customHandInfoContainer,
      isRival: activeTab === ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? true : false
    })
  }, [activeTab, handData, selectedGameType, setSenseiParams])

  const {
    data: analyzedTaggedHandsList,
    isLoading: isHandsLoading,
    fetchNextPage,
    hasNextPage
  } = useInfiniteQuery<AnalyzedTaggedHandsResponse>({
    queryKey: [`analyzed-tagged-hands-${selectedFilter}-${selectedSortCategory}-${selectedGameType}-${activeTab}`],
    queryFn: ({ pageParam = 0 }) => fetchAnalyzedTaggedHands({ pageParam }),
    getNextPageParam: (lastPage) => lastPage?.nextOffset ?? undefined,
    initialPageParam: 0
  })

  const getAnalyzedTaggedHandsData = useMemo(() => {
    const analyzedTaggedHands = analyzedTaggedHandsList?.pages.flatMap((page) => page?.records) || []
    if (!handData || Object.keys(handData).length === 0 || analyzedTaggedHands.length === 0) {
      setHandData(analyzedTaggedHands?.[0])
    }
    return analyzedTaggedHands
  }, [analyzedTaggedHandsList, handData])

  const totalHands = analyzedTaggedHandsList?.pages?.[0]?.aggregatedData?.number_of_hands || 0

  const onClickHand = (data) => {
    setHandData(data)
    createGAEvent(GA_EVENT_NAMES.HAND_CARD_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
  }

  const renderItem = useCallback(
    ({ item }): React.ReactElement => {
      if (!item) return <></>
      const isSelected = handData?.handId === item?.handId
      return (
        <>
          {activeTab !== ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? (
            <HandListingCard
              data={item}
              showHandPlayIcon={true}
              onClickHandId={onClickHandId}
              isWeb={isWeb}
              onHandleHandClick={onClickHand}
              onBookmarkClick={onBookmarkClick}
              isSelected={isSelected}
              selectedGameType={selectedGameType}
              screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
              key={`hand-list-${item?.handId}`}
            />
          ) : (
            <RivalHandsListingCard
              data={item}
              showHandPlayIcon={selectedGameType === GAME_TYPES.CASH_GAME}
              onClickHandId={onClickHandId}
              isWeb={isWeb}
              onHandleHandClick={onClickHand}
              onBookmarkClick={onBookmarkClick}
              isSelected={isSelected}
              selectedGameType={selectedGameType}
              screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
              handleWinnerData={handleWinnerData}
              setIsWinnersSheetVisible={setIsWinnersSheetVisible}
            />
          )}
        </>
      )
    },
    [handData, isWeb, onClickHandId, onClickHand, onBookmarkClick, selectedGameType, selectedFilter]
  )

  const keyExtractor = (item): string => item?.handId || ''

  const updateSelectedSortCategory = useRef((newSortCategory: SORT_CATEGORIES) => {
    createGAEvent(GA_EVENT_NAMES.SORT_ITEM_SELECTED, {
      filterValue: newSortCategory,
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
    setSelectedSortCategory(newSortCategory)
    onCloseSortModal()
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
    <View>
      {activeTab !== ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? (
        isHandsLoading ? (
          <ShimmerCardLoader />
        ) : (
          <View style={webStyles.InfoBoxContinerStyle}>
            <CustomInfoBox
              infoBoxes={analyzedHandsInfoBoxData}
              customInfoBoxesContainerStyle={styles.InfoBoxContinerStyle}
              shouldShowInfoIcon={false}
              toolTipContainerStyle={{ width: 220, maxHeight: 147 }}
            />
          </View>
        )
      ) : null}
    </View>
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

  const onFilterChange = (filter: string[]) => {
    setSelectedSortCategory(SORT_CATEGORIES.LATEST_TO_OLDEST)
    createGAEvent(GA_EVENT_NAMES.BUTTON_CLICKED, {
      filterName: GA_FILTER_NAME.ANALYSE_TAGGED_HANDS_FILTER,
      filterValue: filter.join(', '),
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
    setSelectedFilter(filter)
  }

  const SortingHeader = ({ totalHands, selectedSortCategory, onSortChange }) => {
    const [isSortModalOpen, setIsSortModalOpen] = useState(false)
    const sortButtonRef = useRef(null)

    const toggleSortModal = () => {
      setIsSortModalOpen(!isSortModalOpen)
    }

    return (
      <View style={webStyles.HandsAndSortButtonContainer}>
        <View style={webStyles.fakeLeftPadding} />
        <Text style={styles.HandsText}>{`${AnalyseTaggedHandsStatic.HandsText} (${totalHands})`}</Text>
        <SortingModalButton
          ref={sortButtonRef}
          selectedSortCategory={selectedSortCategory}
          onSortingModalShow={toggleSortModal}
          isSortModalOpen={isSortModalOpen}
        />
        <SortingModal
          sortCategoriesList={sortCategoriesList}
          selectedSortCategory={selectedSortCategory}
          updateSelectedSortCategory={onSortChange}
          isOpen={isSortModalOpen}
          onClose={() => setIsSortModalOpen(false)}
          buttonRef={sortButtonRef}
        />
        <View style={webStyles.fakeRightPadding} />
      </View>
    )
  }

  const renderContent = () => (
    <ScrollView style={webStyles.Container} stickyHeaderIndices={[0]}>
      <View style={styles.FilterContainer}>
        {isDataLoading ? (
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

      {/* Animated Header */}
      {activeTab !== ANALYSED_TAG_HAND_TABS.RIVAL_HANDS && (
        <Animated.View style={animatedHeaderStyle}>{renderListHeaderComponent()}</Animated.View>
      )}

      <View style={webStyles.ItemContainer}>
        <FlatList
          data={getAnalyzedTaggedHandsData}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          onEndReached={onEndReachedHandListing}
          scrollEnabled={getAnalyzedTaggedHandsData?.length > 0}
          onEndReachedThreshold={0.5}
          estimatedItemSize={HAND_SESSION_ITEM_HEGHT}
          stickyHeaderIndices={[0]}
          nestedScrollEnabled
          contentContainerStyle={webStyles.ContentContainerStyle}
          ListFooterComponent={renderFooterComponent}
          ListFooterComponentStyle={webStyles.footerComponentStyle}
          ListEmptyComponent={
            isHandsLoading ? null : (
              <View
                style={{
                  minHeight:
                    screenHeight -
                    (200 + // filter bar height
                      (activeTab !== ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? 100 : 0) + // info box
                      100), // estimated margin/padding, SortingHeader etc.
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingBottom: 16,
                  marginBottom: 16
                }}
              >
                <EmptyState
                  message="No Hands data are available"
                  subMessage="Try adjusting the date range to explore your stats"
                  emptyStateIcon="session_and_hands_empty"
                />
              </View>
            )
          }
          ListHeaderComponent={() => (
            <SortingHeader totalHands={totalHands} selectedSortCategory={selectedSortCategory} onSortChange={updateSelectedSortCategory} />
          )}
          onScroll={onScroll}
          scrollEventThrottle={16}
          containerStyle={webStyles.HandItemContainer}
        />

        {handData && (
          <View style={webStyles.HandItemInfoContainer}>
            {/* if you are modifying the params here then also modify in useeffect above as same params are used to call another sensei instance */}
            <HandInfo
              info={{
                handData: handData,
                selectedGameType,
                isTournament: selectedGameType === GAME_TYPES.TOURNAMENT
              }}
              screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
              customContainerStyle={webStyles.customHandInfoContainer}
              isRival={activeTab === ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? true : false}
              senseiHidden
            />
          </View>
        )}
      </View>
    </ScrollView>
  )

  const renderEmptyContent = () => (
    <View style={webStyles.Container}>
      <View style={styles.FilterContainer}>
        {isDataLoading ? (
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

      {/* Animated Header */}
      {activeTab !== ANALYSED_TAG_HAND_TABS.RIVAL_HANDS && (
        <Animated.View style={animatedHeaderStyle}>{renderListHeaderComponent()}</Animated.View>
      )}

      <View style={webStyles.ItemContainer}>
        <FlatList
          data={getAnalyzedTaggedHandsData}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          onEndReached={onEndReachedHandListing}
          scrollEnabled={getAnalyzedTaggedHandsData?.length > 0}
          onEndReachedThreshold={0.5}
          estimatedItemSize={HAND_SESSION_ITEM_HEGHT}
          stickyHeaderIndices={[0]}
          nestedScrollEnabled
          contentContainerStyle={webStyles.ContentContainerStyle}
          ListFooterComponent={renderFooterComponent}
          ListFooterComponentStyle={webStyles.footerComponentStyle}
          ListEmptyComponent={
            isHandsLoading ? null : (
              <View
                style={{
                  minHeight:
                    screenHeight -
                    (200 + // filter bar height
                      (activeTab !== ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? 100 : 0) + // info box
                      100), // / estimated margin/padding, SortingHeader etc.
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingBottom: 16,
                  marginBottom: 16
                }}
              >
                <EmptyState
                  message="No Hands data are available"
                  subMessage="Try adjusting the date range to explore your stats"
                  emptyStateIcon="session_and_hands_empty"
                />
              </View>
            )
          }
          ListHeaderComponent={() => (
            <SortingHeader totalHands={totalHands} selectedSortCategory={selectedSortCategory} onSortChange={updateSelectedSortCategory} />
          )}
          onScroll={onScroll}
          scrollEventThrottle={16}
          containerStyle={webStyles.HandItemContainer}
        />

        {handData && (
          <View style={webStyles.HandItemInfoContainer}>
            {/* if you are modifying the params here then also modify in useeffect above as same params are used to call another sensei instance */}
            <HandInfo
              info={{
                handData: handData,
                selectedGameType,
                isTournament: selectedGameType === GAME_TYPES.TOURNAMENT
              }}
              screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
              customContainerStyle={webStyles.customHandInfoContainer}
              isRival={activeTab === ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? true : false}
              senseiHidden
            />
          </View>
        )}
      </View>
    </View>
  )

  return getAnalyzedTaggedHandsData?.length > 0 ? renderContent() : renderEmptyContent()
}
