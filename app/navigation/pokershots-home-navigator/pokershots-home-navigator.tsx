import React, { useEffect } from 'react'
import { Text, View } from 'react-native'
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { styles } from './pokershots-home-navigator.styles'
import { Device } from '@poker-shots/utils'
import { colors } from '@poker-shots/theme'
import { useNavigation } from '@react-navigation/native'
import { SVGS } from '../../assets/svgs'
import { makeTopTabBarScreenOptions } from '../navigator-styles'

const Tab = createMaterialTopTabNavigator()
const TAB_BAR_DEFAULT_HEIGHT = 46

const tabOptions = (colors, isDark) =>
  makeTopTabBarScreenOptions(colors, isDark, false, 2, TAB_BAR_DEFAULT_HEIGHT, {
    tabBarIndicatorStyle: {
      backgroundColor: colors.palette.blue67,
      height: 2,
      borderTopStartRadius: 6,
      borderTopEndRadius: 6,
      width: Device.screenWidth / 3.4,
      marginLeft: (Device.screenWidth / 2 - Device.screenWidth / 3.5) / 2
    }
  })

export const PokerShotsHomeNavigator = (props) => {
  const { tabs, tabName } = props
  const navigation = useNavigation()
  const topTabBarScreenOptions = tabOptions(colors, false)

  useEffect(() => {
    if (tabName) {
      navigation.setParams({ tabName: null }) // Reset tabName to avoid loops
      navigation.navigate(tabName)
    }
  }, [tabName, navigation])

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      initialRouteName={tabName || tabs?.[0].key} // Use tabName or default to the first tab
    >
      {tabs?.map(({ key, type, icon, label, component: Screen, ...tabProps }) => (
        <Tab.Screen
          key={key}
          name={type || ''}
          // options={{
          //   tabBarLabel: ({ focused }) => <Text style={[styles.TabText, focused && [styles.ActiveTabText]]}>{label || ''}</Text>,
          //   tabBarIcon: ({ focused }) => <Icon name={icon} size={24} color={focused ? colors.palette.blue04 : colors.palette.greyB0B} />
          // }}
          options={{
            tabBarLabel: ({ focused }) => (
              <View style={styles.TabRow}>
                {key === 'CASH_GAME' ? (
                  <SVGS.CashGames color={focused ? colors.palette.blue04 : colors.palette.grey909} />
                ) : (
                  <Icon name={icon} size={20} color={focused ? colors.palette.blue04 : colors.palette.greyB0B} />
                )}
                <Text style={[styles.TabText, focused && styles.ActiveTabText]}>{label || ''}</Text>
              </View>
            )
          }}
        >
          {(screenProps) => <Screen {...screenProps} {...tabProps} />}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}
