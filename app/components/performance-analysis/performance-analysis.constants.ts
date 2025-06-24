import { colors } from '../../theme'

export const OPPONENTS_CHART_SECTION = {
  title: 'No of Opponents',
  subText: '',
  customChartConfig: {
    barColor: colors.palette.orange671,
    strokeDasharray: true
  },
  yAxisSuffix: '%',
  legendConfig: [
    {
      title: 'No of Opponents',
      backgroundColor: colors.palette.orange671
    }
  ]
}

export const TIME_OF_DAY = {
  title: 'Time of the Day',
  subText: '',
  chartDescBackground: colors.palette.grey724,
  customChartConfig: {
    barColor: colors.palette.orange671,
    strokeDasharray: true
  },
  yAxisSuffix: '%',
  legendConfig: [
    {
      title: 'Session Timings',
      backgroundColor: colors.palette.orange671
    }
  ]
}

export const DEVICE_COMPARISON = {
  title: 'Mobile Vs Desktop',
  subText: '',
  chartDescBackground: colors.palette.grey724,
  yAxisSuffix: '',
  customChartConfig: {
    barColors: {
      mobile: colors.palette.blue67,
      desktop: colors.palette.blue100
    }
  },
  legendConfig: [
    {
      title: 'Desktop',
      backgroundColor: colors.palette.blue100
    },
    {
      title: 'Mobile',
      backgroundColor: colors.palette.blue67
    }
  ]
}

export const SESSION_LENGTH = {
  title: 'Session Length',
  subText: '',
  chartDescBackground: colors.palette.grey724,
  customChartConfig: {
    barColor: colors.palette.green149,
    strokeDasharray: true
  },
  yAxisSuffix: '%',
  legendConfig: [
    {
      title: 'Session Lengths',
      backgroundColor: colors.palette.green149
    }
  ]
}

export const DURATION_FILTER_VALUES = {
  month: '30',
  day: '1',
  six_months: '180'
}

export const FILTERS = [
  { title: 'Winning Hands %', key: 'hand_winning_percentage', enabled: true, order: 1 },
  { title: 'Winning Session %', key: 'session_winning_percentage', enabled: true, order: 2 },
  { title: 'Win Rate', key: 'winrate', enabled: true, order: 3 }
]

export const filterTitle = {
  hand_winning_percentage: 'Winning Hands %',
  session_winning_percentage: 'Winning Session %',
  winrate: 'Win Rate'
}

export const DURATION_DROPDOWN_OPTIONS = [
  { title: '1 Day', key: 'day', label: '1 Day', enabled: true, order: 1 },
  { title: '1 Month', key: 'month', label: '1 Month', enabled: true, order: 2 },
  { title: '6 Months', key: 'six_months', label: '6 Month', enabled: true, order: 3 }
]

export const FILTERS_VS_KEYS = {
  hand_winning_percentage: 'winning_hands',
  session_winning_percentage: 'winning_sessions',
  winrate: 'win_rate'
}

const CHARTS = {
  NO_OF_OPPONENTS: 'numOfOpponents',
  TIME_OF_DAY: 'timeOfDay',
  SESSION_LENGTH: 'sessionLength',
  DEVICE_COMPARISON: 'deviceComparison'
}

export const CHARTS_VS_TOOLTIP_STYLES_WEB = {
  [CHARTS.NO_OF_OPPONENTS]: { width: 220, maxHeight: 147, left: 385 },
  [CHARTS.TIME_OF_DAY]: { width: 220, maxHeight: 147, left: 806 },
  [CHARTS.DEVICE_COMPARISON]: { width: 220, maxHeight: 147, left: 365},
  [CHARTS.SESSION_LENGTH]: { width: 220, maxHeight: 147, left: 826 }
}

export const CHARTS_VS_TOOLTIP_STYLES_MOBILE = {
  [CHARTS.NO_OF_OPPONENTS]: { width: 220, maxHeight: 147, left: 55 },
  [CHARTS.TIME_OF_DAY]: { width: 220, maxHeight: 147, left: 45   },
  [CHARTS.DEVICE_COMPARISON]: { width: 220, maxHeight: 147, left: 60 },
  [CHARTS.SESSION_LENGTH]: { width: 220, maxHeight: 147, left: 50   }
}
