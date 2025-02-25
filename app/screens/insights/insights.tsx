import React, { useEffect, useState } from 'react'
import { View, Dimensions, Text, Platform} from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '../../theme'
import { makeTopTabBarScreenOptions } from '../../navigation/navigator-styles'
import { INSIGHTS_TABS } from '../../constants'
import { styles } from './insights.styles'
import { ScreenHeader } from '../../components/screen-header'
import { Opponents, PerformanceAnalysis } from '../../components'
import { useNavigation } from '@react-navigation/native'
import {TABS_VS_LABLES} from './insights.constants'
import WebHeader from '../../components/web-header'

const screenWidth = Dimensions.get('screen').width
const Tab = createMaterialTopTabNavigator()

const TAB_BAR_DEFAULT_HEIGHT = 46

interface InsightScreenProps {
  route: any
}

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

export const InsightScreen = (props: InsightScreenProps) => {
  const topTabBarScreenOptions = tabOptions(colors, false)
  const { tabName } = props.route?.params || {}
  const [selectedTab, setSelectedTab] = useState(tabName)

  useEffect(() => {
    if (tabName){setSelectedTab(tabName)}
  }, [tabName])

  const navigation = useNavigation()
  const isWeb = Platform.OS === 'web'

  const TABS = [
    {
      name: INSIGHTS_TABS.performanceAnalysis.name,
      component: PerformanceAnalysis,
      options: { title: INSIGHTS_TABS.performanceAnalysis.label },
      initialProps: {}
    },
    {
      name: INSIGHTS_TABS.opponents.name,
      component: Opponents,
      options: { title: INSIGHTS_TABS.opponents.label },
      initialProps: {}
    }
  ]

  useEffect(() => {
    if (tabName) {
      navigation.setParams({ tabName: null }) // Reset tabName to avoid loops
      navigation.navigate(tabName)
    }
  }, [tabName, navigation])

  const currentTab = TABS.find(tab => tab.name === selectedTab)
  const {initialProps: webInitialProps, component: WebScreen} = currentTab || {}

  return (
    <View style={styles.MainContainer}>
      {isWeb ? <WebHeader title={ TABS_VS_LABLES[selectedTab]} /> : <ScreenHeader title={'Insights'} />}
      {!isWeb && <Tab.Navigator
        screenOptions={topTabBarScreenOptions}
        initialLayout={styles.InitialLayout}
        sceneContainerStyle={{
          backgroundColor: colors.screenBackgroundColorHigh
        }}
        initialRouteName={tabName || INSIGHTS_TABS.performanceAnalysis.name} // Use tabName or default to the first tab
      >
        {TABS.map(({ name, initialProps, component: Screen, options  }) => (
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
      </Tab.Navigator>}
      {isWeb && <WebScreen {...webInitialProps} />}
    </View>
  )
}
