import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { HandInfoDetails, HandInfoSummary } from '../../screens/hand-info/components'
import { LoadProgress, TagsDetailsItem } from '@poker-shots/components'
import { styles, getTopTabBarScreenOptions } from './hand-info-navigator.styles'
import { Text, View } from 'react-native'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { colors, fonts } from '@poker-shots/theme'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'Summary', component: HandInfoSummary },
  { name: 'Details', component: HandInfoDetails }
]

interface HandInfoNavigatorProps {
  handInfoDetails?: any
  miniGamesTypeId?: any
  tableId?: any
  isLoading?: boolean
  tagsDetails?: Array<TagsDetailsItem>
  screenName?: string
  setActiveTab?: (tab: string) => void
}

export const HandInfoNavigator = (props: HandInfoNavigatorProps) => {
  const { isLoading = false, screenName = '', setActiveTab } = props
  const topTabBarScreenOptions = getTopTabBarScreenOptions(false, tabs, fonts)

  return (
    <Tab.Navigator screenOptions={topTabBarScreenOptions} initialLayout={styles.InitialLayout} sceneContainerStyle={styles.ScreenContainer}>
      {tabs.map(({ name, component: Screen }) => (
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
              createGAEvent(GA_EVENT_NAMES.HAND_ID_INFO_TAB_CLICKED, { tabValue: name, screenName })
              setActiveTab?.(name)
            }
          }}
        >
          {() => (isLoading ? <LoadProgress absoluteCenter={true} /> : <Screen {...props} />)}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}
