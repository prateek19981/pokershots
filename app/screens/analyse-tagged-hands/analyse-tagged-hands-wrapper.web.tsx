import React, { useState } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { AnalyseTaggedHands } from './analyse-tagged-hands.web'
import { CustomTouchableOpacity, LoadProgress, TagsDetailsItem } from '@poker-shots/components'
import { styles, getTopTabBarScreenOptions } from './analyse-tagged-hands-wrapper.styles'
import { Text, View } from 'react-native'
import { SVGS } from '@poker-shots/assets'
import WebHeader from '../../components/web-header'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { colors, fonts } from '@poker-shots/theme'
import { AnalyseTaggedHandsStatic } from './analyse-tagged-hands.props'
import WebModal from '../../components/web-modal'
import { WinnersBottomSheet } from '../../components/rival-hand-listing-card/components/winner-bottomsheet'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'My Hands', key: 'my_hands', component: AnalyseTaggedHands },
  { name: 'Rival Hands', key: 'rival_hands', component: AnalyseTaggedHands }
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
  const { isLoading = false, screenName = '' } = props
  const topTabBarScreenOptions = getTopTabBarScreenOptions(false, tabs, fonts)
  const [selectedGameType, setSelectedGameType] = useState('cashgame')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState(tabs[0].name)
  const [isWinnersSheetVisible, setIsWinnersSheetVisible] = useState(false)
  const [winnerArray, setWinnerArray] = useState([])

  const onOpenReorderModal = () => {
    window.updateIsInSidebarBackdrop(true)
    setIsModalOpen(true)
    createGAEvent(GA_EVENT_NAMES.EDIT_REORDER_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    })
  }

  const handleWinnerData = (winnerData) => {
    setWinnerArray(winnerData)
  }

  const ScreenHeaderRightComponent = () => (
    <CustomTouchableOpacity style={styles.WebEditIcon} onPress={onOpenReorderModal}>
      <SVGS.EditIcon />
      <Text style={styles.WebEditIconText}>{'Edit/Reorder'}</Text>
    </CustomTouchableOpacity>
  )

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
                    tabKey={tabKey}
                    isModalOpen={isModalOpen}
                    setIsWinnersSheetVisible={setIsWinnersSheetVisible}
                    setIsModalOpen={setIsModalOpen}
                    selectedGameType={selectedGameType}
                    setSelectedGameType={setSelectedGameType}
                    onOpenReorderModal={onOpenReorderModal}
                    activeTab={activeTab}
                    handleWinnerData={handleWinnerData}
                  />
                )
              }
            </Tab.Screen>
          ))}
        </Tab.Navigator>
        <WebModal isOpen={isWinnersSheetVisible} onClose={() => setIsWinnersSheetVisible(false)} shouldShowDeleteIcon={false}>
          <WinnersBottomSheet winnerArray={winnerArray} onClose={() => setIsWinnersSheetVisible(false)} />
        </WebModal>
      </View>
    </>
  )
}
