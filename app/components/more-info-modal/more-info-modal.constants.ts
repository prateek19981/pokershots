import { SVGS } from '../../assets/svgs'

// TODO: Get screen names from ScreenMap
export const MORE_INFO_MODAL_CONFIG = [
  {
    section: 'Home',
    items: [
      {
        title: 'Cash Games',
        IconComponent: SVGS.CashGames,
        navigationParams: { screen: 'PokerShotHome', params: { tabName: 'CASH_GAME' } }
      },
      {
        title: 'Tournaments',
        IconComponent: SVGS.TournamentIcon,
        navigationParams: { screen: 'PokerShotHome', params: { tabName: 'TOURNAMENTS' } }
      }
    ]
  },
  {
    section: 'Insights',
    items: [
      {
        title: 'Opponents',
        IconComponent: SVGS.OpponentsIcon,
        navigationParams: { screen: 'InsightsScreen', params: { tabName: 'opponents' } }
      },
      {
        title: 'Performance Analysis',
        IconComponent: SVGS.PerfAnalysisIcon,
        navigationParams: { screen: 'InsightsScreen', params: { tabName: 'performanceAnalysis' } }
      },
      {
        title: 'Search Opponents',
        IconComponent: SVGS.SearchOpponentsIcon,
        navigationParams: { screen: 'SearchAndCompare' }
      }
    ]
  },
  {
    section: 'Study Zone',
    items: [
      { title: 'EV Chart',
        iconName: 'bar-chart',
        navigationParams: { screen: 'EvChartsScreen'},
        IconComponent: SVGS.EvChartIcon },
      {
        title: 'Pre-Flop Ranges',
        IconComponent: SVGS.PreflopIcon,
        navigationParams: { screen: 'PreflopRange' }
      },
      {
        title: 'Analyse Tagged Hands',
        IconComponent: SVGS.AnalyseTaggedHandIcon,
        navigationParams: { screen: 'AnalyseTaggedHandsScreen' }
      },
      {
        title: 'Odds Calculator',
        IconComponent: SVGS.OddsCalculatorIcon,
        navigationParams: { screen: 'OddsCalculator' }
      }
    ]
  },
  {
    section: 'FAQ’s',
    items: [
      {
        title: 'FAQS',
        IconComponent: SVGS.FaqIcon,
        navigationParams: { screen: 'FAQScreen', params: { tabName: 'faq' } }
      },
      {
        title: 'Glossary of Terms',
        IconComponent: SVGS.GlossaryIcon,
        navigationParams: { screen: 'FAQScreen', params: { tabName: 'glossary' } }
      }
    ]
  }
]
