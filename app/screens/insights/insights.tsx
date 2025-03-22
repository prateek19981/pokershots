import React, { useEffect } from 'react'
import { View, Dimensions, Text} from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '../../theme'
import { ScreensMap } from '@poker-shots/constants'
import { makeTopTabBarScreenOptions } from '../../navigation/navigator-styles'
import { INSIGHTS_TABS } from '../../constants'
import { styles } from './insights.styles'
import { ScreenHeader } from '../../components/screen-header'
import { CustomTouchableOpacity, Opponents, PerformanceAnalysis } from '../../components'
import { useNavigation } from '@react-navigation/native'
import { SVGS } from '@poker-shots/assets'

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

  const navigation = useNavigation()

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

  const navigateToSearch = () => {
    navigation.navigate(ScreensMap.SearchAndCompare.name)
  }

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader title={'Insights'} rightComponent={<CustomTouchableOpacity style={styles.SearchIcon} onPress={navigateToSearch}><SVGS.SearchIcon width={24} height={24} /></CustomTouchableOpacity>} />
      <Tab.Navigator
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
      </Tab.Navigator>
    </View>
  )
}
