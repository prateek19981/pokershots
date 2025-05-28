import React, { useState, useEffect } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { AnalyseTaggedHands } from './analyse-tagged-hands.web'
import { CustomTouchableOpacity, LoadProgress, TagsDetailsItem } from '@poker-shots/components'
import { styles, getTopTabBarScreenOptions } from './analyse-tagged-hands-wrapper.styles'
import { Text, View } from 'react-native'
import { SVGS } from '@poker-shots/assets'
import WebHeader from '../../components/web-header'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { colors, fonts } from '@poker-shots/theme'
import { AnalyseTaggedHandsStatic, AnalyzedTaggedHandsFilterResponse, GAME_TYPES } from './analyse-tagged-hands.props'
import WebModal from '../../components/web-modal'
import { WinnersBottomSheet } from '../../components/rival-hand-listing-card/components/winner-bottomsheet'
import ReorderModal from './components/reorder-modal'
import { TagCreationErrorModal } from '../../components/hand-listing-card/tag-creation-error-modal/tag-creation-error-modal'
import { useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { webStyles } from './analyse-tagged-hands.module.styles'
import { HandTaggingModal } from '../../components/hand-listing-card/hand-tagging-modal/hand-listing-modal.web'
import { SenseiLauncher } from '../hand-info/components/sensei-launcher/sensei-launcher.web'

const Tab = createMaterialTopTabNavigator()

export const ANALYSED_TAG_HAND_TABS = {
  MY_HANDS: 'my_hands',
  RIVAL_HANDS: 'rival_hands'
}

const tabs: any[] = [
  { name: 'My Hands', key: ANALYSED_TAG_HAND_TABS.MY_HANDS, component: AnalyseTaggedHands },
  { name: 'Rival Hands', key: ANALYSED_TAG_HAND_TABS.RIVAL_HANDS, component: AnalyseTaggedHands }
]

interface AnalyseTaggedHandsWrapperProps {
  handInfoDetails?: any
  miniGamesTypeId?: any
  tableId?: any
  isLoading?: boolean
  tagsDetails?: Array<TagsDetailsItem>
  screenName?: string
}

export const AnalyseTaggedHandsWrapper = (props: AnalyseTaggedHandsWrapperProps) => {
  const { screenNameRef } = props?.route?.params || {}
  const { isLoading = false, screenName = '' } = props
  const topTabBarScreenOptions = getTopTabBarScreenOptions(false, tabs, fonts)
  const [selectedGameType, setSelectedGameType] = useState('cashgame')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(tabs[0].name)
  const [isWinnersSheetVisible, setIsWinnersSheetVisible] = useState(false)
  const [winnerArray, setWinnerArray] = useState([])
  const [isTagCreationErrorModalVisible, setIsTagCreationErrorModalVisible] = useState(false)
  const [editingTag, setEditingTag] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isTagBookmarked, setIsTagBookmarked] = useState(false)
  const [handId, setHandId] = useState()
  const [senseiParams, setSenseiParams] = useState({
    info: {
      handData: {},
      selectedGameType: '',
      isTournament: true
    },
    screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS,
    isRival: false
  })

  const onOpenReorderModal = () => {
    window.updateIsInSidebarBackdrop(true)
    setIsModalOpen(true)
    createGAEvent(GA_EVENT_NAMES.EDIT_REORDER_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
  }

  useEffect(() => {
    window.updateIsInSidebarBackdrop(isWinnersSheetVisible)
  }, [isWinnersSheetVisible])

  useEffect(() => {
    screenNameRef.current = activeTab === ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? GA_SCREEN_NAMES.RIVAL_HANDS : GA_SCREEN_NAMES.MY_HANDS
  }, [activeTab])

  const onClickHandId = (handId) => {
    setHandId(handId)
  }

  const closeModal = () => {
    window.updateIsInSidebarBackdrop(false)
    setIsModalOpen(false)
  }

  const onUpdateIsEditingTag = () => {
    window.updateIsInSidebarBackdrop(false)
    setEditingTag(false)
  }

  const onCloseIsTagCreationErrorModalVisible = () => {
    setIsTagCreationErrorModalVisible(false)
  }

  const onUpdateIsTagCreationErrorModalVisible = () => {
    setIsTagCreationErrorModalVisible(true)
  }

  const handleSaveBookmark = (handId, isBookMarked = false) => {
    setIsTagBookmarked(isBookMarked)
  }

  const fetchAnalyzedTaggedHandsFilters = async (): Promise<AnalyzedTaggedHandsFilterResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      hand_type: selectedGameType === GAME_TYPES.CASH_GAME ? 'cash' : 'tour',
      is_rival_hand: activeTab === ANALYSED_TAG_HAND_TABS.RIVAL_HANDS ? true : false
    }
    const result = await Api.getAnalyzedTaggedHandsFilters(payload)
    return result?.msg as AnalyzedTaggedHandsFilterResponse
  }

  const {
    data,
    isLoading: isDataLoading,
    isFetching
  } = useQuery<AnalyzedTaggedHandsFilterResponse>({
    queryKey: [`analyzed-tagged-hands-filters-${selectedGameType}-${activeTab}`],
    queryFn: fetchAnalyzedTaggedHandsFilters
  })

  const handleWinnerData = (winnerData) => {
    setWinnerArray(winnerData)
  }

  const ScreenHeaderRightComponent = () => (
    <CustomTouchableOpacity style={styles.WebEditIcon} onPress={onOpenReorderModal}>
      <SVGS.EditIcon />
      <Text style={styles.WebEditIconText}>{'Edit/Reorder'}</Text>
    </CustomTouchableOpacity>
  )

  const onBookmarkClick = (handIdData) => {
    createGAEvent(GA_EVENT_NAMES.BOOKMARK_HAND_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
    window.updateIsInSidebarBackdrop(true)
    setEditingTag(true)
    setHandId(handIdData)
  }

  return (
    <>
      <View style={styles.Container}>
        <WebHeader title={AnalyseTaggedHandsStatic.screenHeaderTitle} rightComponent={<ScreenHeaderRightComponent />} />
        <Tab.Navigator
          screenOptions={topTabBarScreenOptions}
          initialLayout={styles.InitialLayout}
          sceneContainerStyle={styles.ScreenContainer}
        >
          {tabs.map(({ name, component: Screen, key: tabKey }) => (
            <Tab.Screen
              key={name}
              name={name}
              options={{
                tabBarLabel: ({ focused }) => (
                  <View style={styles.TabBarViewStyle}>
                    <Text style={focused ? styles.TabBarLabelFocused : styles.TabBarLabelNotFocused}>{name}</Text>
                  </View>
                ),
                tabBarIndicatorStyle: {
                  backgroundColor: colors.palette.blue67
                }
              }}
              listeners={{
                tabPress: (e) => {
                  setActiveTab(tabKey)
                  createGAEvent(GA_EVENT_NAMES.HAND_ID_INFO_TAB_CLICKED, { tabValue: name, screenName })
                }
              }}
            >
              {() =>
                isLoading ? (
                  <LoadProgress absoluteCenter={true} />
                ) : (
                  <Screen
                    {...props}
                    setIsWinnersSheetVisible={setIsWinnersSheetVisible}
                    selectedGameType={selectedGameType}
                    setSelectedGameType={setSelectedGameType}
                    onOpenReorderModal={onOpenReorderModal}
                    activeTab={activeTab}
                    handleWinnerData={handleWinnerData}
                    isTagBookmarked={isTagBookmarked}
                    onClickHandId={onClickHandId}
                    setEditingTag={setEditingTag}
                    isDataLoading={isDataLoading}
                    data={data}
                    onBookmarkClick={onBookmarkClick}
                    setSenseiParams={setSenseiParams}
                  />
                )
              }
            </Tab.Screen>
          ))}
        </Tab.Navigator>
        <WebModal isOpen={isWinnersSheetVisible} onClose={() => setIsWinnersSheetVisible(false)} shouldShowDeleteIcon={false}>
          <WinnersBottomSheet winnerArray={winnerArray} onClose={() => setIsWinnersSheetVisible(false)} />
        </WebModal>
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
            setErrorMessage={setErrorMessage}
          />
        </WebModal>
        <WebModal isOpen={isTagCreationErrorModalVisible} onClose={onCloseIsTagCreationErrorModalVisible} shouldShowDeleteIcon={false}>
          <TagCreationErrorModal
            onCloseIsTagCreationErrorModalVisible={onCloseIsTagCreationErrorModalVisible}
            onOpenReorderModal={onOpenReorderModal}
            selectedGameType={selectedGameType}
            errorMessage={errorMessage}
          />
        </WebModal>
        <SenseiLauncher {...senseiParams} screenNameRef={screenNameRef} />
      </View>
    </>
  )
}
