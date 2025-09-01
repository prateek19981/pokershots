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
import Sidebar from './sidebar'
import { useChatbotStore } from '../store/chatbot-store'
import { AskBaaziScreen } from '../screens/ask-baazi/ask-baazi'
import { PortalProvider } from '@gorhom/portal'
import { createGAEvent, GA_EVENT_NAMES } from '../utils/ga-events'
import PlatformLottieView from '../components/platform-aware-lottie/PlatformLottie'
import { createNavigationContainerRef } from '@react-navigation/native'
import { fetchUserData, getTokenExpiryTime } from './app-navigator.helpers'
import { AskBaaziHistory } from '@poker-shots/screens'
import { useSenseiHistoryStore } from '../store/sensei-history-store'
import { FilterFooter } from '../components/custom-filter-footer/custom-filter-footer'

// Bottom Tab Navigator
const Tab = createBottomTabNavigator()
export const navigationRef = createNavigationContainerRef()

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

export const FloatingHelpButton = ({ marginBottom = 0, screenName = '', setShowChatbotHandInfo, handInfo = false, screenNameRef }) => {
  const navigation = useNavigation()
  const { showChatbot, setShowChatbot } = useChatbotStore()
  const [isHovered, setIsHovered] = useState(false)
  const handleOnpress = () => {
    if (handInfo) {
      Device.isWeb ? setShowChatbotHandInfo(true) : navigation.navigate(ScreensMap.AskBaaziScreen.name)
    } else {
      Device.isWeb ? setShowChatbot(!showChatbot) : navigation.navigate(ScreensMap.AskBaaziScreen.name)
    }
    createGAEvent(GA_EVENT_NAMES.SENSEI_BUTTON_CLICKED, { screenName: screenNameRef?.current || screenName })
  }

  return (
    <View id="customview">
      {!Device.isWeb && (
        <CustomTouchableOpacity style={[!handInfo && styles.helpButton, marginBottom]} onPress={handleOnpress} id="touchable">
          <View style={styles.helpButtonIcon} id="helpButton">
            <PlatformLottieView
              source={require('../assets/animations/mobile_sensei_background.json')}
              autoPlay={true}
              loop={true}
              style={styles.senseiLottieMobileIcon}
            />
            <PlatformLottieView
              source={require('../assets/animations/mobile_sensei_foreground.json')}
              autoPlay={true}
              loop={true}
              style={styles.senseiForegroundLottieMobileIcon}
            />
          </View>
        </CustomTouchableOpacity>
      )}
      {Device.isWeb && !isHovered && (
        <CustomTouchableOpacity
          style={[marginBottom, styles.nonHoveredDesktopSensei]}
          onPress={handleOnpress}
          onMouseEnter={() => setIsHovered(true)}
        >
          <View style={styles.lottieViewWrapper}>
            <PlatformLottieView source={require('../assets/animations/desktop_sesei_without_hover.json')} autoPlay={true} loop={true} />
          </View>
        </CustomTouchableOpacity>
      )}
      {Device.isWeb && isHovered && (
        <CustomTouchableOpacity
          style={[marginBottom, styles.nonHoveredDesktopSensei]}
          onPress={handleOnpress}
          onMouseLeave={() => setIsHovered(false)}
        >
          <View style={styles.lottieViewWrapper}>
            <PlatformLottieView source={require('../assets/animations/desktop_sensei.json')} autoPlay={true} loop={true} />
          </View>
        </CustomTouchableOpacity>
      )}
    </View>
  )
}

const EmptyComponent = () => null

const TabNavigator = (props) => {
  const { screenNameRef, showBackButton, tabBarHeight, footerHeight } = props.route?.params || {}
  const { showMoreFilterModal, setShowMoreFilterModal } = useFilterStore()
  const { showChatbot, setShowChatbot } = useChatbotStore()
  
  const [currentTab, setCurrentTab] = useState('PokerShotHome')
  const navigation = useNavigation()

  useEffect(() => {
    const unsubscribe = navigation.addListener('state', (e) => {
      const route = e.data.state.routes.find((r) => r.name === 'PokerShotMain')
      if (route) {
        const focusedRouteName = getFocusedRouteNameFromRoute(route) ?? 'PokerShotHome'
        setCurrentTab(focusedRouteName)
      }
    })

    return unsubscribe
  }, [navigation])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      try {
        const state = navigation.getState()
        if (state) {
          const route = state.routes.find((r) => r.name === 'PokerShotMain')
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

  const shouldShowSensai = currentTab === 'PokerShotHome' || currentTab === 'More'
  const isRedirectedFromFooter = !showBackButton
  
  // Check if current tab should show footer
  const shouldShowFooter = currentTab !== 'PokerShotHome'
  
  // Adjust margin based on footer visibility
  const marginBottom = {
    bottom: shouldShowFooter ? (footerHeight || 0) + 34 : 34
  }

  return (
    <>
      <Tab.Navigator
        screenOptions={() => ({
          tabBarLabel,
          tabBarActiveTintColor: palette.blue04,
          tabBarInactiveTintColor: palette.white,
          tabBarLabelStyle: styles.tabBarLabelStyle,
          tabBarStyle: [
            { ...styles.tabBarStyle }, 
            isRedirectedFromFooter && { 
              marginBottom: (tabBarHeight || 0) + (shouldShowFooter ? (footerHeight || 0) : 0) + 16 
            }
          ],
          tabBarIconStyle: styles.tabBarIcon,
          tabBarButton,
          headerShown: false
        })}
      >
        <Tab.Screen
          name={ScreensMap.PokerShotHome.name}
          component={ScreensMap.PokerShotHome.component}
          initialParams={{ screenNameRef, showBackButton, footerHeight }}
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
          initialParams={{ screenNameRef, footerHeight }}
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
          initialParams={{ screenNameRef, footerHeight }}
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
      {shouldShowSensai && (
        <FloatingHelpButton
          marginBottom={isRedirectedFromFooter ? { 
            marginBottom: (tabBarHeight || 0) + (shouldShowFooter ? (footerHeight || 0) : 0) + 16 
          } : marginBottom}
          screenName={currentTab}
          screenNameRef={screenNameRef}
        />
      )}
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

export const getPokerShotStack = (PokerStack, screenNameRef = { current: '' }, showBackButton = true, footerHeight = 0): JSX.Element => {
  useEffect(() => {
    // use below function to call functions needed on the main app loading
    fetchUserData()
  }, [])

  return (
    <>
      {getIsWeb() && (
        <PokerStack.Screen
          name={ScreensMap.PokerShotHome.name}
          component={ScreensMap.PokerShotHome.component}
          initialParams={{ screenNameRef, showBackButton, footerHeight }}
        />
      )}

      <PokerStack.Screen 
        name={ScreensMap.EvChartsScreen.name} 
        component={ScreensMap.EvChartsScreen.component}
        initialParams={{ footerHeight }}
      />
      <PokerStack.Screen 
        name={ScreensMap.ChartsScreen.name} 
        component={ScreensMap.ChartsScreen.component}
        initialParams={{ footerHeight }}
      />
      <PokerStack.Screen
        name={ScreensMap.GameSessions.name}
        component={ScreensMap.GameSessions.component}
        initialParams={{ screenNameRef, footerHeight }}
      />
      <PokerStack.Screen 
        name={ScreensMap.FAQScreen.name} 
        component={ScreensMap.FAQScreen.component} 
        initialParams={{ screenNameRef, footerHeight }} 
      />
      <PokerStack.Screen
        name={ScreensMap.PreflopRange.name}
        component={ScreensMap.PreflopRange.component}
        options={{ headerShown: false }}
        initialParams={{ footerHeight }}
      />
      <PokerStack.Screen 
        name={ScreensMap.SearchAndCompare.name} 
        component={ScreensMap.SearchAndCompare.component}
        initialParams={{ footerHeight }}
      />
      <PokerStack.Screen 
        name={ScreensMap.GameCareerMobile.name} 
        component={ScreensMap.GameCareerMobile.component}
        initialParams={{ footerHeight }}
      />
      <PokerStack.Screen 
        name={ScreensMap.EditDeleteTags.name} 
        component={ScreensMap.EditDeleteTags.component}
        initialParams={{ footerHeight }}
      />
      <PokerStack.Screen 
        name={ScreensMap.InsightsScreen.name} 
        component={ScreensMap.InsightsScreen.component}
        initialParams={{ footerHeight }}
      />
      <PokerStack.Screen
        name={ScreensMap.SessionDetails.name}
        component={ScreensMap.SessionDetails.component}
        initialParams={{ screenNameRef, footerHeight }}
      />
      <PokerStack.Screen 
        name={ScreensMap.HandInfoScreen.name} 
        component={ScreensMap.HandInfoScreen.component}
        initialParams={{ footerHeight }}
      />
      <PokerStack.Screen
        name={ScreensMap.AnalyseTaggedHandsScreen.name}
        component={ScreensMap.AnalyseTaggedHandsScreen.component}
        initialParams={{ screenNameRef, footerHeight }}
      />
      <PokerStack.Screen
        name={ScreensMap.AskBaaziScreen.name}
        component={ScreensMap.AskBaaziScreen.component}
        initialParams={{ screenNameRef, footerHeight }}
      />
      <PokerStack.Screen
        name={ScreensMap.AskBaaziHistoryScreen.name}
        component={ScreensMap.AskBaaziHistoryScreen.component}
        initialParams={{ screenNameRef, footerHeight }}
      />
      <PokerStack.Screen 
        name={ScreensMap.OddsCalculator.name} 
        component={ScreensMap.OddsCalculator.component}
        initialParams={{ footerHeight }}
      />
      <PokerStack.Screen 
        name={ScreensMap.FullScreenChart.name} 
        component={ScreensMap.FullScreenChart.component}
        initialParams={{ footerHeight }}
      />
    </>
  )
}

export const AppNavigator = ({
  initPokerStack,
  showSensei = true,
  screenNameRef = { current: '' },
  isAnalysedHandsScreen = false,
  showBackButton = true,
  tabBarHeight,
  footerHeight = 60 // Default footer height
}) => {
  const navigation = useNavigation()
  const { showChatbot, setShowChatbot } = useChatbotStore()
  const { openDesktopSensei } = useSenseiHistoryStore()
  const [screenName, setScreenName] = useState('')
  const [currentScreenName, setCurrentScreenName] = useState('PokerShotHome')

  useEffect(() => {
    if (Device.isWeb) {
      const params = new URLSearchParams(window?.location.search)
      const screenNameFromUrl = params.get('screenName') || ''
      if (screenNameFromUrl) {
        setScreenName(screenNameFromUrl)
        setCurrentScreenName(screenNameFromUrl)
        navigation.navigate(screenNameFromUrl)
      }
    }
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('state', (e) => {
      try {
        const state = e.data.state
        if (state && state.routes) {
          const currentRoute = state.routes[state.index]
          if (currentRoute) {
            // For mobile: check if we're in tab navigator and get the focused tab
            if (currentRoute.name === 'PokerShotMain' && currentRoute.state) {
              const tabRoute = currentRoute.state.routes[currentRoute.state.index]
              setCurrentScreenName(tabRoute.name)
            } else {
              // For web: direct stack navigation
              setCurrentScreenName(currentRoute.name)
            }
          }
        }
      } catch (error) {
        console.log('Navigation state error:', error)
      }
    })

    return unsubscribe
  }, [navigation])

  // Check if current screen should show footer
  // Exclude PokerShotHome for both web and mobile
  const shouldShowFooter = currentScreenName !== 'PokerShotHome' && currentScreenName !== 'AskBaaziScreen'

  return (
    <View style={[styles.rootContainer, Platform.OS === 'web' && styles.webContainer]}>
      <View style={[styles.mainContainer, shouldShowFooter && { paddingBottom: footerHeight }]}>
        {Platform.OS === 'web' && <Sidebar screenNameRef={screenNameRef} isAnalysedHandsScreen={isAnalysedHandsScreen} />}

        {Platform.OS === 'web' && !showChatbot && showSensei && (
          <View style={{ 
            position: 'absolute', 
            bottom: shouldShowFooter ? 100 + footerHeight : 100, 
            right: 20, 
            zIndex: 9999 
          }}>
            <FloatingHelpButton screenNameRef={screenNameRef} />
          </View>
        )}

        {Device.isWeb && showChatbot && (
          <View style={[styles.Chatbot, shouldShowFooter && { bottom: footerHeight }]}>
            {openDesktopSensei ? <AskBaaziHistory /> : <AskBaaziScreen setShowChatbot={setShowChatbot} screenNameRef={screenNameRef} />}
          </View>
        )}

        <Stack.Navigator
          screenOptions={{ headerShown: false }}
          initialRouteName={isAnalysedHandsScreen ? ScreensMap.AnalyseTaggedHandsScreen.name : ScreensMap.PokerShotHome.name}
        >
          {Platform.OS !== 'web' && (
            <Stack.Screen 
              name="PokerShotMain" 
              component={TabNavigator} 
              initialParams={{ screenNameRef, showBackButton, tabBarHeight, footerHeight }} 
            />
          )}
          {initPokerStack && getPokerShotStack(Stack, screenNameRef, showBackButton, footerHeight)}
        </Stack.Navigator>
        {Platform.OS !== 'web' && <MoreInfoModal />}
      </View>
      
      {/* Conditional Persistent Footer - Only show if not on PokerShotHome */}
      {shouldShowFooter && <FilterFooter/>}
      
      {/* Original DateRangeSelector for modal functionality */}
      <DateRangeSelector />
    </View>
  )
}

// App Entry Point
export const RootRoutes = () => {
  const [appLoaded, setAppLoaded] = useState(false)
  const [showSensei, setShowSensei] = useState(true)
  const screenNameRef = useRef('')
  const footerHeight = 60 // Define your footer height

  useFonts(fontSources)
  
  const handleStateChange = (state) => {
    if (
      state.routes[state.index].name === 'AnalyseTaggedHandsScreen' ||
      state.routes[state.index].name === 'SessionDetails' ||
      state.routes[state.index].name === 'OddsCalculator' ||
      state.routes[state.index].name === 'HandInfoScreen'
    ) {
      setShowSensei(false)
    } else {
      setShowSensei(true)
    }
  }
  
  let refreshTimeoutId: number
  let currentAuthToken = ''

  const scheduleTokenRefresh = (token: string) => {
    if (Device.isWeb) {
      const expirationTime = getTokenExpiryTime(token)
      const currentTime = Date.now()
      const buffer = 2000 // 2 seconds buffer after expiry
      let delay = expirationTime - currentTime + buffer

      if (delay < 0) {
        delay = 0
      }

      console.log(`Scheduling token refresh in ${delay} ms, token expires at ${new Date(expirationTime).toLocaleTimeString()})`)

      refreshTimeoutId = window.setTimeout(() => {
        window.parent?.postMessage({ type: 'REFRESH_TOKEN' }, '*')
      }, delay)
    }
  }

  useEffect(() => {
    if (Device.isWeb) {
      const handleMessage = async (event: MessageEvent) => {
        if (event?.data?.type === 'AUTH_TOKEN') {
          const newToken = event.data.authToken
          await AppConfig.init({ authToken: newToken })
          scheduleTokenRefresh(newToken)
        }
      }
      window.addEventListener('message', handleMessage)
      return () => {
        window.removeEventListener('message', handleMessage)
      }
    }
  }, [])

  useEffect(() => {
    if (Device.isWeb) {
      const params = new URLSearchParams(window.location.search)
      currentAuthToken = params.get('authToken') || ''
      scheduleTokenRefresh(currentAuthToken)
      localStorage.setItem('authToken', currentAuthToken)
    }

    const initialise = async () => {
      await initIcons()
      await AppConfig.init({ authToken: currentAuthToken })
      setAppLoaded(true)
    }

    if (window?.location?.href?.includes('localhost')) {
      initialise()
    }

    if (currentAuthToken || !Device.isWeb) {
      initialise()
    }
  }, [])
  
  const isAnalysedHandsScreen =
    Device.isWeb && (window.location.href.includes('AnalyseTaggedHandsScreen') || window.location.href.includes('analyse-tagged-hands'))

  if (appLoaded) {
    return (
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView style={styles.rootContainer}>
          <PortalProvider>
            <NavigationContainer
              linking={{
                prefixes: ['http://localhost:8081', 'myapp://'],
                config: WebRoutesConfig
              }}
              onStateChange={handleStateChange}
              ref={navigationRef}
            >
              <AppNavigator
                initPokerStack
                showBackButton
                tabBarHeight
                footerHeight={footerHeight}
                showSensei={showSensei}
                screenNameRef={screenNameRef}
                isAnalysedHandsScreen={isAnalysedHandsScreen}
              />
            </NavigationContainer>
          </PortalProvider>
        </GestureHandlerRootView>
      </QueryClientProvider>
    )
  } else {
    return null
  }
}