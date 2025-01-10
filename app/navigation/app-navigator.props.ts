import { NavigatorScreenParams } from '@react-navigation/native'
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { SearchListingProps } from '@poker-shots/utils'

export type TabParamList = {
  PokerShotHome: undefined
  SearchAndCompare: undefined
  More: undefined
}

export type StackParamList = {
  PokerShotMain: NavigatorScreenParams<TabParamList>
  EvChartsScreen: undefined
  ChartsScreen: undefined
  GameCareerMobile: { userData: SearchListingProps }
  GameSessions: undefined
  FAQScreen: undefined
  PreflopRange: undefined
  HandListingScreen: undefined
  EditDeleteTags: undefined
  HandInfoScreen: undefined
  InsightsScreen: undefined
}

export type StackNavigationProps<RouteName extends keyof StackParamList> = NativeStackScreenProps<StackParamList, RouteName>

export type TabNavigationProps<RouteName extends keyof TabParamList> = BottomTabScreenProps<TabParamList, RouteName>
