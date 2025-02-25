import { SVGS } from '../../assets/svgs'

const HOME = {
    title: 'PokerShotHome',
    IconComponent: SVGS.CashGames,
    section: 'Overview',
    navigationParams: { screen: 'PokerShotHome', params: { tabName: 'CASH_GAME' } }
  }

export const DEFAULT_SCREEN = HOME

export const MORE_INFO_MODAL_CONFIG = [
    HOME,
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
      { title: 'EV Chart', iconName: 'bar-chart', navigationParams: null, IconComponent: SVGS.EvChartIcon },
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
    title: 'FAQ’s',
    IconComponent: SVGS.FaqIcon,
    section: 'FAQ’s',
    navigationParams: { screen: 'FAQScreen', params: { tabName: 'faq' } }
  }
]
