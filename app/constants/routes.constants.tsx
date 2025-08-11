import { SearchListingProps } from '@poker-shots/utils'
import * as Screens from '../screens'
import * as Component from '../components'

export type ScreensMapParamList = {
  PokerShotHome: undefined
  InsightsScreen: undefined
  ChartsScreen: undefined
  GameSessions: undefined
  EvChartsScreen: undefined
  PreflopRange: undefined
  SearchAndCompare: undefined
  FAQScreen: undefined
  EditDeleteTags: undefined
  HandInfoScreen: undefined
  AnalyseTaggedHandsScreen: undefined
  GameCareerMobile: { userData: SearchListingProps }
}

export const ScreensMap = {
  PokerShotHome: {
    name: 'PokerShotHome',
    label: 'HOME',
    route: '/home',
    component: Screens.PokerShotHome
  },
  InsightsScreen: {
    name: 'InsightsScreen',
    label: 'INSIGHTS',
    route: '/insight',
    component: Screens.InsightScreen
  },
  ChartsScreen: {
    name: 'ChartsScreen',
    label: 'Charts Screen',
    route: '/charts',
    component: Screens.ChartsScreen
  },
  GameSessions: {
    name: 'GameSessions',
    label: 'Game Sessions',
    route: '/game-sessions',
    component: Screens.GameSessions
  },
  EvChartsScreen: {
    name: 'EvChartsScreen',
    label: 'Ev Charts',
    route: '/ev-charts',
    component: Screens.EvChartsScreen
  },
  PreflopRange: {
    name: 'PreflopRange',
    label: 'Preflop',
    route: 'pre-flop-range',
    component: Screens.PreflopRange
  },
  SearchAndCompare: {
    name: 'SearchAndCompare',
    label: 'Search',
    route: '/search-and-compare',
    component: Screens.SearchAndCompare
  },
  FAQScreen: {
    name: 'FAQScreen',
    label: 'FAQs',
    route: '/faq-n-glossary',
    component: Screens.FAQScreen
  },
  EditDeleteTags: {
    name: 'EditDeleteTagsScreen',
    label: 'EditDeleteTags',
    route: '/edit-tags',
    component: Screens.EditTagsScreen
  },
  MoreInfoModal: {
    name: 'MoreInfoModal',
    label: 'More',
    route: 'more-info',
    component: Component.MoreInfoModal
  },
  SessionDetails: {
    name: 'SessionDetails',
    label: 'Session Details',
    route: 'session-details',
    component: Screens.SessionDetails
  },
  GameCareerMobile: {
    name: 'GameCareerMobile',
    label: 'Game Career',
    route: '/game-career',
    component: Screens.GameCareerMobile
  },
  AskBaaziScreen: {
    name: 'AskBaaziScreen',
    label: 'Ask Baazi Screen',
    route: '/ask-baazi-screen',
    component: Screens.AskBaaziScreen
  },
  AskBaaziHistoryScreen: {
    name: 'AskBaaziHistoryScreen',
    label: 'Ask Baazi History Screen',
    route: '/ask-baazi-history',
    component: Screens.AskBaaziHistory
  },
  HandInfoScreen: {
    name: 'HandInfoScreen',
    label: 'Hand Info',
    route: '/hand-info',
    component: Screens.HandInfo
  },
  AnalyseTaggedHandsScreen: {
    name: 'AnalyseTaggedHandsScreen',
    label: 'Analyse Tagged Hands',
    route: '/analyse-tagged-hands',
    component: Screens.AnalyseTaggedHandsWrapper
  },
  OddsCalculator: {
    name: 'OddsCalculator',
    label: 'Odds Calculator',
    route: '/odds-calculator',
    component: Screens.OddsCalculator
  },
  FullScreenChart: {
    name: 'FullScreenChart',
    label: 'Full Screen Chart',
    route: '/full-screen-chart',
    component: Screens.FullScreenChart
  }
} as const

const createWebRoutes = () => ({
  screens: {
    PokerShotMain: {
      screens: {
        [ScreensMap.PokerShotHome.name]: ScreensMap.PokerShotHome.route,
        [ScreensMap.InsightsScreen.name]: ScreensMap.InsightsScreen.route
      }
    },
    [ScreensMap.GameSessions.name]: ScreensMap.GameSessions.route,
    [ScreensMap.ChartsScreen.name]: ScreensMap.ChartsScreen.route,
    [ScreensMap.FAQScreen.name]: ScreensMap.FAQScreen.route,
    [ScreensMap.PreflopRange.name]: ScreensMap.PreflopRange.route,
    [ScreensMap.EvChartsScreen.name]: ScreensMap.EvChartsScreen.route,
    [ScreensMap.EditDeleteTags.name]: ScreensMap.EditDeleteTags.route,
    [ScreensMap.SessionDetails.name]: ScreensMap.SessionDetails.route,
    [ScreensMap.GameCareerMobile.name]: ScreensMap.GameCareerMobile.route,
    [ScreensMap.AskBaaziScreen.name]: ScreensMap.AskBaaziScreen.route,
    [ScreensMap.AskBaaziHistoryScreen.name]: ScreensMap.AskBaaziHistoryScreen.route,
    [ScreensMap.HandInfoScreen.name]: ScreensMap.HandInfoScreen.route,
    [ScreensMap.OddsCalculator.name]: ScreensMap.OddsCalculator.route,
    [ScreensMap.AnalyseTaggedHandsScreen.name]: ScreensMap.AnalyseTaggedHandsScreen.route
  }
})

export type RootStackParamList = {
  SessionDetails: {
    sessionData: string
  }
  GameSessions: {}
  HandInfoScreen: {}
}

export const WebRoutesConfig = createWebRoutes()
