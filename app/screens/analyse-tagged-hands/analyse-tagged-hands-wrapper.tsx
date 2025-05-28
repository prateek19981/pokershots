import React, { useEffect, useState } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { AnalyseTaggedHands } from './analyse-tagged-hands'
import { CustomTouchableOpacity, LoadProgress, ScreenHeader, TagsDetailsItem } from '@poker-shots/components'
import { styles, getTopTabBarScreenOptions } from './analyse-tagged-hands-wrapper.styles'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { SVGS } from '@poker-shots/assets'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { colors, fonts } from '@poker-shots/theme'
import { AnalyseTaggedHandsStatic } from './analyse-tagged-hands.props'
import { ScreensMap } from '@poker-shots/constants'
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
  const { screenNameRef } = props?.route?.params || {}
  const { isLoading = false, screenName = '' } = props
  const topTabBarScreenOptions = getTopTabBarScreenOptions(false, tabs, fonts)
  const [selectedGameType, setSelectedGameType] = useState('cashgame')
  const [HandsData, setHandsData] = useState({})
  const [isHandsFetching, setIsHandsFetching] = useState(false)
  const navigation = useNavigation()
  const [isWinnersSheetVisible, setIsWinnersSheetVisible] = useState(false)
  const [winnerArray, setWinnerArray] = useState([])
  const [activeTab, setActiveTab] = useState('my_hands') // Changed to use key instead of name

  const ScreenHeaderRightComponent = () => (
    <CustomTouchableOpacity
      style={styles.EditIcon}
      onPress={() =>
        navigation.navigate(ScreensMap.EditDeleteTags.name, {
          data: HandsData,
          isLoading,
          isFetching: isHandsFetching,
          selectedGameType
        })
      }
    >
      <SVGS.EditIcon />
    </CustomTouchableOpacity>
  )

  useEffect(() => {
    screenNameRef.current = activeTab === 'my_hands' ? GA_SCREEN_NAMES.MY_HANDS : GA_SCREEN_NAMES.RIVAL_HANDS
  }, [activeTab])

  const handleHandsData = (currentData) => {
    setHandsData(currentData)
  }

  const handleHandsDataFetching = (isDataFetching) => {
    setIsHandsFetching(isDataFetching)
  }

  const handleWinnerData = (winnerData) => {
    setWinnerArray(winnerData)
  }

  return (
    <>
      <View style={styles.Container}>
        <ScreenHeader title={AnalyseTaggedHandsStatic.screenHeaderTitle} rightComponent={<ScreenHeaderRightComponent />} />
        <Tab.Navigator
          screenOptions={{
            ...topTabBarScreenOptions,
            swipeEnabled: true // Explicitly enable swipe gestures
          }}
          initialLayout={styles.InitialLayout}
          sceneContainerStyle={styles.ScreenContainer}
          screenListeners={{
            // Add a listener to update activeTab state on tab change from swipe
            state: (e) => {
              const routes = e.data.state.routes
              const index = e.data.state.index
              const currentTabKey = tabs[index].key
              setActiveTab(currentTabKey)
            }
          }}
        >
          {tabs.map(({ name, component: Screen, key: tabKey }) => (
            <Tab.Screen
              key={tabKey}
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
                tabPress: () => {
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
                    selectedGameType={selectedGameType}
                    setIsWinnersSheetVisible={setIsWinnersSheetVisible}
                    handleWinnerData={handleWinnerData}
                    setSelectedGameType={setSelectedGameType}
                    handleHandsData={handleHandsData}
                    isWinnersSheetVisible={isWinnersSheetVisible}
                    handleHandsDataFetching={handleHandsDataFetching}
                    activeTab={activeTab}
                  />
                )
              }
            </Tab.Screen>
          ))}
        </Tab.Navigator>
      </View>
      <WinnersBottomSheet isVisible={isWinnersSheetVisible} onClose={() => setIsWinnersSheetVisible(false)} winnerArray={winnerArray} />
    </>
  )
}
