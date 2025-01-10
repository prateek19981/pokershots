// TODO: Get screen names from ScreenMap
export const MORE_INFO_MODAL_CONFIG = [
  {
    section: 'Home',
    items: [
      { title: 'Cash Games', iconName: 'cash', navigationParams: null },
      { title: 'Tournaments', iconName: 'trophy', navigationParams: null }
    ]
  },
  {
    section: 'Insights',
    items: [
      {
        title: 'Opponents',
        iconName: 'people',
        navigationParams: { screen: 'InsightsScreen', params: { tabName: 'opponents' } }
      },
      {
        title: 'Performance Analysis',
        iconName: 'analytics',
        navigationParams: { screen: 'InsightsScreen', params: { tabName: 'performanceAnalysis' } }
      },
      {
        title: 'Search Opponents',
        iconName: 'search',
        navigationParams: { screen: 'SearchAndCompare' }
      }
    ]
  },
  {
    section: 'Study Zone',
    items: [
      {
        title: 'Hand Listing',
        iconName: 'bar-chart',
        navigationParams: { screen: 'HandListingScreen' }
      },
      { title: 'EV Chart', iconName: 'bar-chart', navigationParams: null },
      {
        title: 'Pre-Flop Ranges',
        iconName: 'git-branch',
        navigationParams: { screen: 'PreflopRange' }
      },
      { title: 'Analyse Tagged Hands', iconName: 'bar-chart', navigationParams: { screen: 'AnalyseTaggedHandsScreen' } },
      { title: 'Odds Calculator', iconName: 'calculator', navigationParams: { screen: 'OddsCalculator' } }
    ]
  },
  {
    section: 'FAQ’s',
    items: [
      {
        title: 'FAQS',
        iconName: 'help-circle',
        navigationParams: { screen: 'FAQScreen', params: { tabName: 'faq' } }
      },
      {
        title: 'Glossary of Terms',
        iconName: 'book',
        navigationParams: { screen: 'FAQScreen', params: { tabName: 'glossary' } }
      }
    ]
  }
]
