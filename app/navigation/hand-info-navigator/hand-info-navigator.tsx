import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { HandInfoDetails, HandInfoSummary } from '../../screens/hand-info/components'
import { LoadProgress, TagsDetailsItem } from '@poker-shots/components'
import { styles, getTopTabBarScreenOptions } from './hand-info-navigator.styles'
import { Text, View } from 'react-native'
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
}

export const HandInfoNavigator = (props: HandInfoNavigatorProps) => {
  const { isLoading = false } = props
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
        >
          {() => (isLoading ? <LoadProgress absoluteCenter={true} /> : <Screen {...props} />)}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}
