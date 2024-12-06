import * as Screens from '@baazi-games/poker-shots/screens'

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
    component: Screens.InsigthScreen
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
  // PreflopRange: {
  //   name: 'PreflopRange',
  //   label: 'Preflop Range',
  //   route: 'pre-flop-range',
  //   component: Screens.PreflopRange,
  // },
  HandListingScreen: {
    name: 'HandListingScreen',
    label: 'HandListing',
    route: '/hand-listing',
    component: Screens.HandListingScreen
  },
  FAQScreen: {
    name: 'FAQScreen',
    label: 'FAQs',
    route: '/faq-n-glossary',
    component: Screens.FAQScreen
  }
}

const createWebRoutes = () => ({
  screens: {
    Main: {
      screens: {
        [ScreensMap.PokerShotHome.name]: ScreensMap.PokerShotHome.route,
        [ScreensMap.InsightsScreen.name]: ScreensMap.InsightsScreen.route
      }
    },
    [ScreensMap.GameSessions.name]: ScreensMap.GameSessions.route,
    [ScreensMap.ChartsScreen.name]: ScreensMap.ChartsScreen.route,
    [ScreensMap.FAQScreen.name]: ScreensMap.FAQScreen.route,
    // [ScreensMap.PreflopRange.name]: ScreensMap.PreflopRange.route,
    [ScreensMap.EvChartsScreen.name]: ScreensMap.EvChartsScreen.route,
    [ScreensMap.HandListingScreen.name]: ScreensMap.HandListingScreen.route
  }
})

export const WebRoutesConfig = createWebRoutes()