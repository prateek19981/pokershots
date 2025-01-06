import React from 'react'
import { Text } from 'react-native'
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './pokershots-home-navigator.styles'
import { Device } from '@poker-shots/utils'
import { colors } from '@poker-shots/theme'

const Tab = createMaterialTopTabNavigator()

export const PokerShotsHomeNavigator = (props) => {
  const { tabs } = props

  return (
    <Tab.Navigator
      initialLayout={{ width: Device.screenWidth, height: 100 }}
    >
      {tabs?.map(({ key, type, icon, label, component: Screen, ...tabProps }, index: number) => { 
        return (
          <Tab.Screen
            key={key}
            name={type || ''}
            options={{
              tabBarLabel: ({ focused }) => <Text style={[styles.TabText, focused && [styles.ActiveTabText]]}>{label || ''}</Text>,
              tabBarIcon: ({ focused }) => <Icon name={icon} size={24} color={focused ? colors.palette.blue04 : colors.palette.greyB0B} />
            }}
          >
            {(screenProps) => <Screen {...screenProps} {...tabProps} />}
          </Tab.Screen>
        )
      })}
    </Tab.Navigator>
  )
}
