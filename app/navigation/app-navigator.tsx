/* eslint-disable func-style */
import React, { useEffect, useState } from 'react'
import { NavigationContainer, useNavigation } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { ScreensMap, WebRoutesConfig } from '../constants/routes.constants'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { styles } from './app-navigator.styles'
import { fontSources, palette } from '../theme'
import { useFonts } from 'expo-font'
import { initIcons } from '@baazi-games/rn-icomoon'
import { AppInitialization } from '@poker-shots/services'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { DateRangeSelector, useFilterStore } from '../components'

// Bottom Tab Navigator
const Tab = createBottomTabNavigator()

const EmptyScreen = () => <></>

const tabBarLabel = ({ children, color }) => {
  switch (children) {
    case ScreensMap.PokerShotHome.name:
      return <Text style={{ color }}>{ScreensMap.PokerShotHome.label}</Text>
    case ScreensMap.InsightsScreen.name:
      return <Text style={{ color }}>{ScreensMap.InsightsScreen.label}</Text>
    default:
      if (typeof children == 'string') {
        return <Text style={{ color }}>{children}</Text>
      } else {
        return <></>
      }
  }
}

const tabBarButton = (props) => (
  <TouchableOpacity
    {...props}
    style={[styles.tabBarItemStyle, props.accessibilityState?.selected ? styles.activeTab : styles.inactiveTab]}
  />
)

const FloatingHelpButton = () => {
  const navigation = useNavigation()

  return (
    <TouchableOpacity
      style={styles.helpButton}
      onPress={() => navigation.navigate('ChatBotHelper')}
    >
      <Ionicons name="help-circle" size={30} color="white" />
    </TouchableOpacity>
  )
}

const TabNavigator = () => {
  const{ showMoreFilterModal, setShowMoreFilterModal } = useFilterStore()

  return (
    <Tab.Navigator
      screenOptions={() => ({
        tabBarLabel,
        tabBarActiveTintColor: palette.blue04,
        tabBarInactiveTintColor: palette.white,
        tabBarLabelStyle: styles.tabBarLabelStyle,
        tabBarStyle: styles.tabBarStyle,
        tabBarIconStyle: styles.tabBarIcon,
        tabBarButton,
        headerShown: false
      })}
    >
      <Tab.Screen name={ScreensMap.PokerShotHome.name} component={ScreensMap.PokerShotHome.component} />
      <Tab.Screen name={ScreensMap.InsightsScreen.label} component={ScreensMap.InsightsScreen.component} />

      <Tab.Screen
        name="More"
        component={() => null}
        options={{
          tabBarButton: (props) => (
            <>
              <TouchableOpacity
                {...props}
                style={[styles.tabBarItemStyle, props.accessibilityState?.selected ? styles.activeTab : styles.inactiveTab]}
                onPress={() => setShowMoreFilterModal(!showMoreFilterModal)}
              >
                <View style={styles.separator} />
                <Text style={[styles.tabBarLabelStyle, { color: props.accessibilityState?.selected ? palette.blue04 : palette.white }]}>
                  MORE
                </Text>
                <Ionicons name="chevron-up-outline" size={22} color={props.accessibilityState?.selected ? palette.blue04 : palette.white} />
              </TouchableOpacity>
            </>
          )
        }}
      />
    </Tab.Navigator>
  )
}

// Root Stack Navigator (for potential future extensions)
const Stack = createNativeStackNavigator()
const queryClient = new QueryClient()

export const AppNavigator = () => {
  const [appLoaded, setAppLoaded] = useState(false)
  useFonts(fontSources)

  useEffect(() => {
    const initialise = async () => {
      await initIcons()
      await AppInitialization.init({})
      setAppLoaded(true)
    }
    initialise()
  }, [])

  if (appLoaded) {
    return (
      <QueryClientProvider client={queryClient}>
        <View style={styles.rootContainer}>
          <DateRangeSelector />
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen name={ScreensMap.EvChartsScreen.name} component={ScreensMap.EvChartsScreen.component} />
            <Stack.Screen name={ScreensMap.ChartsScreen.name} component={ScreensMap.ChartsScreen.component} />
            <Stack.Screen name={ScreensMap.GameSessions.name} component={ScreensMap.GameSessions.component} />
            <Stack.Screen name={ScreensMap.FAQScreen.name} component={ScreensMap.FAQScreen.component} />
            <Stack.Screen name={ScreensMap.PreflopRange.name} component={ScreensMap.PreflopRange.component} options={{ headerShown: false }} />
            <Stack.Screen name={ScreensMap.HandListingScreen.name} component={ScreensMap.HandListingScreen.component} />
            <Stack.Screen name={ScreensMap.EditDeleteTags.name} component={ScreensMap.EditDeleteTags.component} />
            <Stack.Screen name={ScreensMap.InsightsScreen.name} component={ScreensMap.InsightsScreen.component} />
          </Stack.Navigator>
        </View>
      </QueryClientProvider>
    )
  } else {
    return null
  }
}

// App Entry Point
export const RootRoutes = () => (
  <GestureHandlerRootView style={styles.rootContainer}>
    <NavigationContainer
      linking={{
        prefixes: ['http://localhost:8081', 'myapp://'], // Customize prefixes as per your app's URL
        config: WebRoutesConfig
      }}
    >
      <AppNavigator />
    </NavigationContainer>
  </GestureHandlerRootView>
)
