import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { WebRoutesConfig } from './web-routes.constants'
import { ContactScreen, HomeScreen, ChartsScreen } from '@baazi-games/poker-shots/screens'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { EvChartsScreen } from 'app/screens/EVChartsScreen'

// Bottom Tab Navigator
const Tab = createBottomTabNavigator()

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName

        if (route.name === 'Home') {
          iconName = focused ? 'home' : 'home-outline'
        } else if (route.name === 'Contact') {
          iconName = focused ? 'call' : 'call-outline'
        }

        // Return the appropriate icon
        return <Ionicons name={iconName} size={size} color={color} />
      },
      tabBarActiveTintColor: '#007AFF',
      tabBarInactiveTintColor: 'gray',
      tabBarStyle: { backgroundColor: '#eee' }
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Contact" component={ContactScreen} />
  </Tab.Navigator>
)

// Root Stack Navigator (for potential future extensions)
const Stack = createNativeStackNavigator()
const queryClient = new QueryClient()

export const AppNavigator = () => (
  <QueryClientProvider client={queryClient}>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen name="Charts" component={ChartsScreen} />
      <Stack.Screen name='EVCharts' component={EvChartsScreen} />
    </Stack.Navigator>
  </QueryClientProvider>
)

// App Entry Point
export function RootRoutes() {
  return (
    <NavigationContainer
      linking={{
        prefixes: ['http://localhost:8081', 'myapp://'], // Customize prefixes as per your app's URL
        config: WebRoutesConfig
      }}
    >
      <AppNavigator />
    </NavigationContainer>
  )
}
