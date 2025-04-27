import React, { useEffect, useState, JSX, useRef } from 'react'
import { getFocusedRouteNameFromRoute, NavigationContainer, useNavigation } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { ScreensMap, WebRoutesConfig } from '../constants/routes.constants'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { View, Text, Platform } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { styles } from './app-navigator.styles'
import { fontSources, palette } from '../theme'
import { useFonts } from 'expo-font'
import { initIcons } from '@baazi-games/rn-icomoon'
import { AppConfig } from '@poker-shots/services'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { CustomTouchableOpacity, DateRangeSelector, MoreInfoModal, useFilterStore } from '../components'
import { StackParamList } from './app-navigator.props'
import { Device, getIsWeb } from '@poker-shots/utils'
import { SVGS } from '../assets/svgs'
import Sidebar from './sidebar'
import { useChatbotStore } from '../store/chatbot-store'
import { jwtDecode } from 'jwt-decode'
import { AskBaaziScreen } from '../screens/ask-baazi/ask-baazi'
import { PortalProvider } from '@gorhom/portal'
import { createGAEvent, GA_EVENT_NAMES } from '../utils/ga-events'
import LottieView from 'lottie-react-native'
import PlatformLottieView from '../components/platform-aware-lottie/PlatformLottie'

// Bottom Tab Navigator
const Tab = createBottomTabNavigator()

const tabBarLabel = ({ children, color, focused }) => {
  switch (children) {
    case ScreensMap.PokerShotHome.name:
      return (
        <Text style={[focused ? styles.TabBarLabelActiveStyle : styles.TabBarLabelInactiveStyle, { color }]}>
          {ScreensMap.PokerShotHome.label}
        </Text>
      )
    case ScreensMap.InsightsScreen.name:
      return (
        <Text style={[focused ? styles.TabBarLabelActiveStyle : styles.TabBarLabelInactiveStyle, { color }]}>
          {ScreensMap.InsightsScreen.label}
        </Text>
      )
    default:
      if (typeof children == 'string') {
        return <Text style={[focused ? styles.TabBarLabelActiveStyle : styles.TabBarLabelInactiveStyle, { color }]}>{children}</Text>
      } else {
        return <></>
      }
  }
}

const tabBarButton = (props) => (
  <CustomTouchableOpacity
    {...props}
    style={[styles.tabBarItemStyle, props.accessibilityState?.selected ? styles.activeTab : styles.inactiveTab]}
  />
)

export const FloatingHelpButton = ({ marginBottom, screenName = '' }) => {
  const navigation = useNavigation()
  const { showChatbot, setShowChatbot } = useChatbotStore()
  const animationRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      animationRef.current?.reset()
      animationRef.current?.play()
    }, 1000) // Adjust based on your animation duration

    return () => clearInterval(interval)
  }, [])

  return (
    <CustomTouchableOpacity
      style={[styles.helpButton, marginBottom]}
      onPress={() => {
        createGAEvent(GA_EVENT_NAMES.ASK_BAAZI_BUTTON_CLICKED, { screenName })
        Device.isWeb ? setShowChatbot(!showChatbot) : navigation.navigate(ScreensMap.AskBaaziScreen.name)
      }}
    >
      <View style={styles.helpButtonIcon}>

        <PlatformLottieView
          source={require('../assets/animations/overview_logo.json')}

          autoPlay
          style={{height: 90, width: 90}}
        />
      </View>
      {Device.isWeb && <Text style={styles.helpButtonText}>Sensei</Text>}
    </CustomTouchableOpacity>
  )
}

const EmptyComponent = () => null

const TabNavigator = () => {
  const { showMoreFilterModal, setShowMoreFilterModal } = useFilterStore()
  const { showChatbot, setShowChatbot } = useChatbotStore()
  const marginBottom = {
    bottom: Device.isAndroid ? 24 : 20
  }

  const [currentTab, setCurrentTab] = useState('PokerShotHome')
  const navigation = useNavigation()

  // Handle navigation state changes to update currentTab when returning to tab navigator
  useEffect(() => {
    const unsubscribe = navigation.addListener('state', (e) => {
      const route = e.data.state.routes.find(r => r.name === 'PokerShotMain')
      if (route) {
        const focusedRouteName = getFocusedRouteNameFromRoute(route) ?? 'PokerShotHome'
        setCurrentTab(focusedRouteName)
      }
    })

    return unsubscribe
  }, [navigation])

  // Add listener for direct navigation back to tabs
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      try {
        const state = navigation.getState()
        if (state) {
          const route = state.routes.find(r => r.name === 'PokerShotMain')
          if (route) {
            const routeName = getFocusedRouteNameFromRoute(route) ?? 'PokerShotHome'
            setCurrentTab(routeName)
          }
        }
      } catch (error) {
        console.log('Navigation state error:', error)
      }
    })

    return unsubscribe
  }, [navigation])

  // Set initial tab on mount
  useEffect(() => {
    setCurrentTab('PokerShotHome')
  }, [])

  return (
    <>
      <Tab.Navigator
        screenOptions={() => ({
          tabBarLabel,
          tabBarActiveTintColor: palette.blue04,
          tabBarInactiveTintColor: palette.white,
          tabBarLabelStyle: styles.tabBarLabelStyle,
          tabBarStyle: { ...styles.tabBarStyle, ...marginBottom },
          tabBarIconStyle: styles.tabBarIcon,
          tabBarButton,
          headerShown: false
        })}
      >
        <Tab.Screen
          name={ScreensMap.PokerShotHome.name}
          component={ScreensMap.PokerShotHome.component}
          listeners={{
            tabPress: () => {
              createGAEvent(GA_EVENT_NAMES.BOTTOM_NAVIGATION_ITEM_CLICKED, { value: ScreensMap.PokerShotHome.name })
              setCurrentTab('PokerShotHome')
            }
          }}
        />
        <Tab.Screen
          name={ScreensMap.InsightsScreen.name}
          component={ScreensMap.InsightsScreen.component}
          options={{ tabBarStyle: styles.TabBarRemovalStyle }}
          listeners={{
            tabPress: () => {
              createGAEvent(GA_EVENT_NAMES.BOTTOM_NAVIGATION_ITEM_CLICKED, { value: ScreensMap.InsightsScreen.name })
              setCurrentTab('InsightsScreen')
            }
          }}
        />
        <Tab.Screen
          name="More"
          component={EmptyComponent}
          options={{
            tabBarButton: (props) => (
              <>
                <CustomTouchableOpacity
                  {...props}
                  style={[styles.tabBarItemStyle, props.accessibilityState?.selected ? styles.activeTab : styles.inactiveTab]}
                  onPress={() => {
                    setShowMoreFilterModal(!showMoreFilterModal)
                    setCurrentTab('More')
                    createGAEvent(GA_EVENT_NAMES.BOTTOM_NAVIGATION_ITEM_CLICKED, { value: 'More' })
                  }}
                >
                  <View style={styles.separator} />
                  <Text style={[styles.tabBarLabelStyle, { color: props.accessibilityState?.selected ? palette.blue04 : palette.white }]}>
                    MORE
                  </Text>
                  <Ionicons
                    name="chevron-up-outline"
                    size={16}
                    color={props.accessibilityState?.selected ? palette.blue04 : palette.white}
                  />
                </CustomTouchableOpacity>
              </>
            )
          }}
        />
      </Tab.Navigator>

      {currentTab === 'PokerShotHome' && <FloatingHelpButton marginBottom={marginBottom} screenName={currentTab} />}

      {/* {Device.isWeb && showChatbot && (
        <View style={styles.Chatbot}>
          <AskBaaziScreen setShowChatbot={setShowChatbot}/>
        </View>
      )} */}
    </>
  )
}

const Stack = createNativeStackNavigator<StackParamList>()
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 24 * 60 * 60 * 1000 // 24 hours
    }
  }
})

export const getPokerShotStack = (PokerStack): JSX.Element => (
  <>
    <PokerStack.Screen name={ScreensMap.PokerShotHome.name} component={ScreensMap.PokerShotHome.component} />
    <PokerStack.Screen name={ScreensMap.EvChartsScreen.name} component={ScreensMap.EvChartsScreen.component} />
    <PokerStack.Screen name={ScreensMap.ChartsScreen.name} component={ScreensMap.ChartsScreen.component} />
    <PokerStack.Screen name={ScreensMap.GameSessions.name} component={ScreensMap.GameSessions.component} />
    <PokerStack.Screen name={ScreensMap.FAQScreen.name} component={ScreensMap.FAQScreen.component} />
    <PokerStack.Screen name={ScreensMap.PreflopRange.name} component={ScreensMap.PreflopRange.component} options={{ headerShown: false }} />
    <PokerStack.Screen name={ScreensMap.SearchAndCompare.name} component={ScreensMap.SearchAndCompare.component} />
    <PokerStack.Screen name={ScreensMap.GameCareerMobile.name} component={ScreensMap.GameCareerMobile.component} />
    <PokerStack.Screen name={ScreensMap.EditDeleteTags.name} component={ScreensMap.EditDeleteTags.component} />
    <PokerStack.Screen name={ScreensMap.InsightsScreen.name} component={ScreensMap.InsightsScreen.component} />
    <PokerStack.Screen name={ScreensMap.SessionDetails.name} component={ScreensMap.SessionDetails.component} />
    <PokerStack.Screen name={ScreensMap.HandInfoScreen.name} component={ScreensMap.HandInfoScreen.component} />
    <PokerStack.Screen name={ScreensMap.AnalyseTaggedHandsScreen.name} component={ScreensMap.AnalyseTaggedHandsScreen.component} />
    <PokerStack.Screen name={ScreensMap.AskBaaziScreen.name} component={ScreensMap.AskBaaziScreen.component} />
    <PokerStack.Screen name={ScreensMap.OddsCalculator.name} component={ScreensMap.OddsCalculator.component} />
    <PokerStack.Screen name={ScreensMap.FullScreenChart.name} component={ScreensMap.FullScreenChart.component} />
  </>
)

// Navigator used by parent app
export const AppNavigator = ({ initPokerStack }: { initPokerStack: boolean }) => {
  const navigation = useNavigation()
  const { showChatbot, setShowChatbot } = useChatbotStore()
  const [screenName, setScreenName] = useState('')
  useEffect(() => {
    if (Device.isWeb) {
      const params = new URLSearchParams(window.location.search)
      const screenNameFromUrl = params.get('screenName') || ''
      if (screenNameFromUrl) {
        setScreenName(screenNameFromUrl)
        navigation.navigate(screenNameFromUrl)
      }
    }
  }, [])
  return (
    <View style={[styles.rootContainer, Platform.OS === 'web' && styles.webContainer]}>
      <View style={styles.mainContainer}>
        {
          Platform.OS === 'web' &&
          <Sidebar
            preSelectedItem={screenName === 'AnalyseTaggedHandsScreen' ? 'Analyse Tagged Hands' : ''}
            preSelectedSection={screenName === 'AnalyseTaggedHandsScreen' ? 'Study Zone' : ''}
            preExpanded={screenName === 'AnalyseTaggedHandsScreen' ? {'Study Zone': true} : {}}
          />
        }
        {Platform.OS === 'web' && !showChatbot && <FloatingHelpButton  marginBottom={100} />}
        {Device.isWeb && showChatbot && (
          <View style={styles.Chatbot}>
            <AskBaaziScreen
              setShowChatbot={setShowChatbot}
            />
          </View>
        )}
        <DateRangeSelector />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {Platform.OS !== 'web' && <Stack.Screen name="PokerShotMain" component={TabNavigator} />}
          {initPokerStack && getPokerShotStack(Stack)}
        </Stack.Navigator>
        {Platform.OS !== 'web' && <MoreInfoModal />}
        {/* {<FloatingHelpButton marginBottom={undefined} />}

        {Device.isWeb && showChatbot && (
          <View style={styles.Chatbot}>
            <AskBaaziScreen/>
          </View>
        )} */}
      </View>
    </View>
  )
}

// App Entry Point
export const RootRoutes = () => {
  const [appLoaded, setAppLoaded] = useState(false)

  useFonts(fontSources)

  let authToken = ''

  useEffect(() => {
    if (Device.isWeb) {
      const params = new URLSearchParams(window.location.search)
      authToken = params.get('authToken') || ''
      localStorage.setItem('authToken', authToken)
    }

    const initialise = async () => {
      await initIcons()
      await AppConfig.init({ authToken: authToken })
      setAppLoaded(true)
    }
    if (authToken || !Device.isWeb) {
      initialise()

    }
  }, [])

  if (appLoaded) {
    return (
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView style={styles.rootContainer}>
          <PortalProvider>
            <NavigationContainer
              linking={{
                prefixes: ['http://localhost:8081', 'myapp://'], // Customize prefixes as per your app's URL
                config: WebRoutesConfig
              }}
            >
              <AppNavigator initPokerStack webToken={authToken} />
            </NavigationContainer>
          </PortalProvider>
        </GestureHandlerRootView>
      </QueryClientProvider>
    )
  } else {
    return null
  }
}
