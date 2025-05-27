import { GA_SCREEN_NAMES } from '../../utils/ga-events'
const getScreenName = (selectedItem: string) => {
  switch (selectedItem) {
    case 'Analyse Tagged Hands':
      return GA_SCREEN_NAMES.ANALYSE_TAGGED_HANDS
    case 'Opponents':
      return GA_SCREEN_NAMES.OPPONENTS
    case 'Performance Analysis':
      return GA_SCREEN_NAMES.PERFORMANCE_ANALYSIS
    case 'Search Opponents':
      return GA_SCREEN_NAMES.SEARCH_OPPONENTS
    case 'EV Chart':
      return GA_SCREEN_NAMES.EV_CHART
    case 'Pre-Flop Guide':
      return GA_SCREEN_NAMES.PREFLOP_RANGE
    case 'Odds Calculator':
      return GA_SCREEN_NAMES.ODDS_CALCULATOR
    default:
      return GA_SCREEN_NAMES.FAQ
  }
}
export { getScreenName }
