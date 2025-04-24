import React, { useState, useRef, useCallback, useMemo, useEffect } from 'react'
import { View, Text } from 'react-native'
import {
  HandListingCard,
  CustomFlashList,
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
  AnalyzedTaggedHandsFilterResponse,
  AnalyzedTaggedHandsResponse,
  getAnalyzedInfoBoxData
} from './analyse-tagged-hands.props'
import { getImage } from '@poker-shots/assets'
import { SortingModal } from '../../components/sorting-modal-button/components'
import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { getIsWeb } from '@poker-shots/utils'
import { webStyles } from './analyse-tagged-hands.module.styles'
import { HandInfo } from '../hand-info'
import ReorderModal from './components/reorder-modal'
import WebModal from '../../components/web-modal'
import { HandTaggingModal } from '../../components/hand-listing-card/hand-tagging-modal/hand-listing-modal.web'
import { TagCreationErrorModal } from '../../components/hand-listing-card/tag-creation-error-modal/tag-creation-error-modal.web'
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
    isModalOpen,
    setIsModalOpen,
    onOpenReorderModal,
    tabKey,
    activeTab,
    setIsWinnersSheetVisible,
    handleWinnerData
  } = props
  const [selectedSortCategory, setSelectedSortCategory] = useState<SORT_CATEGORIES>(SORT_CATEGORIES.LATEST_TO_OLDEST)
  const [selectedFilter, setSelectedFilter] = useState<string[]>([])
  const [handData, setHandData] = useState({})
  const [editingTag, setEditingTag] = useState(false)
  const [isTagBookmarked, setIsTagBookmarked] = useState(false)
  const isWeb = getIsWeb()
  const [handId, setHandId] = useState()
  const [isTagCreationErrorModalVisible, setIsTagCreationErrorModalVisible] = useState(false)
  const [isSortModalOpen, setIsSortModalOpen] = useState(false)
  const sortButtonRef = useRef(null)

  const closeModal = () => {
    window.updateIsInSidebarBackdrop(false)
    setIsModalOpen(false)
  }

  const onUpdateIsEditingTag = () => {
    window.updateIsInSidebarBackdrop(false)
    setEditingTag(false)
  }

  const onCloseSortModal = () => {
    setIsSortModalOpen(false)
  }

  const toggleSortModal = () => {
    createGAEvent(GA_EVENT_NAMES.SORT_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
    setIsSortModalOpen(!isSortModalOpen)
  }

  const onClickHandId = (handId) => {
    setHandId(handId)
  }

  const onBookmarkClick = () => {
    createGAEvent(GA_EVENT_NAMES.BOOKMARK_HAND_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
    window.updateIsInSidebarBackdrop(true)
    setEditingTag(true)
  }

  const onCloseIsTagCreationErrorModalVisible = () => {
    setIsTagCreationErrorModalVisible(false)
  }

  const onUpdateIsTagCreationErrorModalVisible = () => {
    setIsTagCreationErrorModalVisible(true)
  }

  const handleSaveBookmark = (isBookMarked = false) => {
    setIsTagBookmarked(isBookMarked)
  }

  const fetchAnalyzedTaggedHandsFilters = async (): Promise<AnalyzedTaggedHandsFilterResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour',
      is_rival_hand: activeTab === 'rival_hands' ? true : false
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
      is_rival_hand: activeTab === 'rival_hands' ? true : false,
      ...sortingParams
    }
    const result = await Api.getAnalyzedTaggedHands(payload)
    return result?.msg as AnalyzedTaggedHandsResponse
  }

  const { data, isLoading, isError, isFetching } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: [`analyzed-tagged-hands-filters-${selectedGameType}-${activeTab}`],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  useEffect(() => {
    setSelectedFilter([data?.[0]?.tag_id])
  }, [data])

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

  const totalHands = getAnalyzedTaggedHandsData.length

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
          {activeTab !== 'rival_hands' ? (
            <HandListingCard
              data={item}
              showHandPlayIcon={true}
              onClickHandId={onClickHandId}
              isWeb={isWeb}
              onHandleHandClick={onClickHand}
              onBookmarkClick={onBookmarkClick}
              isTagBookmarked={isTagBookmarked}
              isSelected={isSelected}
              selectedGameType={selectedGameType}
              screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
            />
          ) : (
            <RivalHandsListingCard
              data={item}
              showHandPlayIcon={true}
              onClickHandId={onClickHandId}
              isWeb={isWeb}
              onHandleHandClick={onClickHand}
              onBookmarkClick={onBookmarkClick}
              isTagBookmarked={isTagBookmarked}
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
    [handData, isWeb, onClickHandId, onClickHand, onBookmarkClick, isTagBookmarked, selectedGameType]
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
    <>
      {activeTab !== 'rival_hands' ? (
        isHandsLoading ? (
          <ShimmerCardLoader />
        ) : (
          <View style={webStyles.InfoBoxContinerStyle}>
            <CustomInfoBox infoBoxes={analyzedHandsInfoBoxData} customInfoBoxesContainerStyle={styles.InfoBoxContinerStyle} />
          </View>
        )
      ) : null}
      <View style={webStyles.HandsAndSortButtonContainer}>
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
          updateSelectedSortCategory={updateSelectedSortCategory}
          isOpen={isSortModalOpen}
          onClose={onCloseSortModal}
          buttonRef={sortButtonRef}
        />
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
      <View style={webStyles.Container}>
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

        {renderListHeaderComponent()}
        <View style={webStyles.ItemContainer}>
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
            containerStyle={webStyles.HandItemContainer}
          />
          {handData && (
            <View style={webStyles.HandItemInfoContainer}>
              <HandInfo
                info={{ handData: handData, selectedGameType, isTournament: selectedGameType === GAME_TYPES.TOURNAMENT }}
                screenName={GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS}
              />
            </View>
          )}
        </View>
      </View>
      <WebModal title="Edit/Reorder Tags" isOpen={isModalOpen} headerStyles={webStyles.ExtendedHeader} onClose={closeModal}>
        <ReorderModal data={data} closeModal={closeModal} isFetching={isFetching} selectedGameType={selectedGameType} />
      </WebModal>
      <WebModal isOpen={editingTag} onClose={onUpdateIsEditingTag} headerStyles={webStyles.ExtendedHeader} shouldShowDeleteIcon={false}>
        <HandTaggingModal
          editingTag={editingTag}
          onUpdateIsTagCreationErrorModalVisible={onUpdateIsTagCreationErrorModalVisible}
          handId={handId}
          isTournament={selectedGameType === GAME_TYPES.TOURNAMENT}
          onSaveBookmark={handleSaveBookmark}
          onUpdateIsEditingTag={onUpdateIsEditingTag}
        />
      </WebModal>
      <WebModal isOpen={isTagCreationErrorModalVisible} onClose={onCloseIsTagCreationErrorModalVisible} shouldShowDeleteIcon={false}>
        <TagCreationErrorModal
          onCloseIsTagCreationErrorModalVisible={onCloseIsTagCreationErrorModalVisible}
          onOpenReorderModal={onOpenReorderModal}
          selectedGameType={selectedGameType}
        />
      </WebModal>
    </>
  )
}
