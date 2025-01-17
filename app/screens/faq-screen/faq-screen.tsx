import React from 'react'
import { View, Dimensions, Text } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '../../theme'
import { QnAList, ScreenHeader } from '@poker-shots/components'
import { makeTopTabBarScreenOptions } from '../../navigation/navigator-styles'
import { FAQ_TABS } from '../../constants'
import { styles } from './faq-screen.styles'

const screenWidth = Dimensions.get('screen').width
const Tab = createMaterialTopTabNavigator()

const TAB_BAR_DEFAULT_HEIGHT = 46

const tabOptions = (colors, isDark) =>
  makeTopTabBarScreenOptions(colors, isDark, false, 2, TAB_BAR_DEFAULT_HEIGHT, {
    tabBarIndicatorStyle: {
      backgroundColor: colors.palette.blue67,
      height: 2,
      borderTopStartRadius: 6,
      borderTopEndRadius: 6,
      width: screenWidth / 3,
      marginLeft: (screenWidth / 2 - screenWidth / 3) / 2
    }
  })

const TabBarLabel = ({ focused, tabLabel }) => (
  <View style={styles.TabBarLabelContainer}>
    <Text style={focused ? styles.TabBarLabelFocused : styles.TabBarLabel}>{tabLabel}</Text>
  </View>
)

const TABS = [
  {
    name: FAQ_TABS.faq.name,
    component: QnAList,
    options: { title: FAQ_TABS.faq.label },
    initialProps: { tabName: FAQ_TABS.faq.name }
  },
  {
    name: FAQ_TABS.glossary.name,
    component: QnAList,
    options: { title: FAQ_TABS.glossary.label },
    initialProps: { tabName: FAQ_TABS.glossary.name }
  }
]

interface FAQScreenProps {
  route: any
}

export const FAQScreen = (props: FAQScreenProps) => {
  const topTabBarScreenOptions = tabOptions(colors, false)
  const { tabName } = props.route?.params || {}

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader title={'FAQs'} />
      <Tab.Navigator
        screenOptions={topTabBarScreenOptions}
        initialLayout={{ width: screenWidth, height: 100 }}
        sceneContainerStyle={{
          backgroundColor: colors.screenBackgroundColorHigh
        }}
        initialRouteName={tabName || FAQ_TABS.faq.name} // Use tabName or default to the first tab
      >
        {TABS.map(({ name, initialProps, component: Screen, options }) => (
          <Tab.Screen
            key={name}
            name={name}
            options={{
              tabBarLabel: ({ focused }) => <TabBarLabel focused={focused} tabLabel={options.title} />
            }}
          >
            {(props) => <Screen {...props} {...initialProps} />}
          </Tab.Screen>
        ))}
      </Tab.Navigator>
    </View>
  )
}
