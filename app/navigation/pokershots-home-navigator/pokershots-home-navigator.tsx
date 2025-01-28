import React, { useEffect } from 'react'
import { Text } from 'react-native'
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './pokershots-home-navigator.styles'
import { Device } from '@poker-shots/utils'
import { colors } from '@poker-shots/theme'
import { useNavigation } from '@react-navigation/native'

const Tab = createMaterialTopTabNavigator()

export const PokerShotsHomeNavigator = (props) => {
  const { tabs, tabName } = props
  const navigation = useNavigation()

  useEffect(() => {
    if (tabName) {
      navigation.setParams({ tabName: null }) // Reset tabName to avoid loops
      navigation.navigate(tabName)
    }
  }, [tabName, navigation])

  return (
    <Tab.Navigator
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      initialRouteName={tabName || tabs?.[0].key} // Use tabName or default to the first tab
    >
      {tabs?.map(({ key, type, icon, label, component: Screen, ...tabProps }) => (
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
      ))}
    </Tab.Navigator>
  )
}
