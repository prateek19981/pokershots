import React, { useCallback, useEffect, useState } from 'react'
import { Text, View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './pokershots-home-navigator.styles'
import { Device } from '@poker-shots/utils'
import { colors } from '@poker-shots/theme'
import { useNavigation } from '@react-navigation/native'
import { makeTopTabBarScreenOptions } from '../navigator-styles'
import { getIsWeb } from '@poker-shots/utils'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { immer } from 'zustand/middleware/immer'
import { create } from 'zustand'
import { PREFERRED_GAME_TYPE } from '../../screens/pokershot-home/constants'

const Tab = createMaterialTopTabNavigator()
const TAB_BAR_DEFAULT_HEIGHT = getIsWeb() ? 77 : 46

const tabOptions = (colors, isDark) =>
  makeTopTabBarScreenOptions(colors, isDark, false, 2, TAB_BAR_DEFAULT_HEIGHT, {
    tabBarIndicatorStyle: {
      backgroundColor: colors.palette.blue67,
      height: 2,
      borderTopStartRadius: 6,
      borderTopEndRadius: 6,
      width: Device.screenWidth / 4,
      marginLeft: (Device.screenWidth / 2 - Device.screenWidth / 4) / 2
    }
  })
interface PokerShotHomeStore {
  selectedTab: string
  setSelectedTab: (tab: string) => void
}

export const FILTER_TYPE = {
  CASH: 'CASH_GAME',
  TOURNAMENT: 'TOURNAMENTS'
}

export const usePokerShotHomeStore = create<PokerShotHomeStore>()(
  immer((set) => ({
    selectedTab: FILTER_TYPE.CASH,
    setSelectedTab: (tab: string) =>
      set((state) => {
        state.selectedTab = tab
      })
  }))
)

export const PokerShotsHomeNavigator = (props) => {
  const { tabs, tabName, onTabChanged, screenNameRef = { current: '' }, preferred_game_type } = props
  const navigation = useNavigation()
  const topTabBarScreenOptions = tabOptions(colors, false)
  const { selectedTab, setSelectedTab } = usePokerShotHomeStore()
  const [firstRendered, setFirstRendered] = useState(true)

  const setNavigateRoute = (_tabName) => {
    navigation.setParams({ tabName: null }) // Reset tabName to avoid loops
    navigation.navigate(_tabName)
  }

  useEffect(() => {
    if (tabName) {
      setNavigateRoute(tabName)
    }

    if (preferred_game_type && firstRendered) {
      const tabSelected = preferred_game_type === PREFERRED_GAME_TYPE.CASH ? FILTER_TYPE.CASH : FILTER_TYPE.TOURNAMENT
      setNavigateRoute(tabSelected)
      setFirstRendered(false)
    }

    const screenSelected = selectedTab === 'CASH_GAME' ? 'CashGame' : 'Tournaments'

    if (screenNameRef && typeof screenNameRef === 'object') {
      screenNameRef.current = screenSelected
    }
  }, [tabName, navigation, selectedTab])

  const handleTabChange = useCallback(
    (key: string) => {
      if (key !== selectedTab) {
        setSelectedTab(key)
        const tabIndex = key?.includes(FILTER_TYPE.CASH) ? 0 : 1
        onTabChanged?.(tabIndex)
      }
    },
    [selectedTab]
  )

  // useEffect(() => {
  //   if (preferred_game_type) {
  //     const tabSelected = preferred_game_type === PREFERRED_GAME_TYPE.CASH ? FILTER_TYPE.CASH : FILTER_TYPE.TOURNAMENT
  //     navigation.setParams({ tabName: null }) // Reset tabName to avoid loops
  //     navigation.navigate(tabSelected)
  //   }
  // }, [])

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={styles.InitialLayout}
      initialRouteName={tabName || tabs?.[0].key} // Use tabName or default to the first tab
    >
      {tabs?.map(({ key, type, IconComponent, label, component: Screen, ...tabProps }) => (
        <Tab.Screen
          key={key}
          name={type || ''}
          options={{
            tabBarLabel: ({ focused }) => (
              <View style={styles.TabRow}>
                {IconComponent && <IconComponent fill={focused ? colors.palette.blue04 : colors.palette.grey909} />}
                <Text style={[styles.TabText, focused && styles.ActiveTabText]}>{label || ''}</Text>
              </View>
            )
          }}
          listeners={{
            state: () => {
              handleTabChange(key)
            },
            tabPress: () => {
              if (getIsWeb()) {
                handleTabChange(key)
              }

              createGAEvent(GA_EVENT_NAMES.TAB_CLICKED, {
                filterName: GA_FILTER_NAME.CASH_GAMES_TOURNAMENT_TAB,
                filterValue: key,
                screenName: GA_SCREEN_NAMES.OVERVIEW
              })
            }
          }}
        >
          {(screenProps) => <Screen {...screenProps} {...tabProps} />}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}
