import { StyleProp, TextStyle } from 'react-native'
import { colors } from '@poker-shots/theme'
import { getCommaSeparatedAmount } from '@poker-shots/utils'
import { TournamentOverviewResponse, kConverter } from './cash-section/cash-section-props'

export type Section = {
  type: string
  label: string
}

export enum TOURNAMENT_INFO_BOX {
  NO_OF_TOURNAMENT = 'No. of Tournaments',
  TOURNAMENTS_WON = 'Tournaments Won',
  TOTAL_CASHES = 'Total Cashes',
  ITM = 'ITM(%)',
  ROI = 'ROI(%)',
  FT_FINISH = 'FT Finish(%)'
}

export const getTournamentInfoBoxData = (
  data: TournamentOverviewResponse,
  width?: number,
  height?: number,
  customInfoBoxTitleStyle?: StyleProp<TextStyle>,
  customInfoBoxValueStyle?: StyleProp<TextStyle>
) => [
  {
    title: TOURNAMENT_INFO_BOX.NO_OF_TOURNAMENT,
    value: data?.total_tournament_played,
    backgroundColor: colors.palette.purpleAFF,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.TOURNAMENTS_WON,
    value: data?.tournament_won,
    backgroundColor: colors.palette.green9B0,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.TOTAL_CASHES,
    value: getCommaSeparatedAmount(data?.total_cashes),
    backgroundColor: colors.palette.yellowFAF,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.ITM,
    value: data?.itm_percentage,
    backgroundColor: colors.palette.redFFC,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.ROI,
    value: data?.roi_percentage,
    backgroundColor: colors.palette.pink4F5,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.FT_FINISH,
    value: data?.roi_percentage,
    backgroundColor: colors.palette.purple6FF,
    width,
    height,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  }
]

export enum CASH_INFO_BOX {
  SESSIONS_PLAYED = 'Sessions Played',
  TOP_HAND = 'Top Hand',
  HANDS_PLAYED = 'Hands Played',
  WIN_RATE = 'Win Rate'
}

function addPlusSign(value: number, profitLoss: number) {
  return profitLoss > 0 ? `+${value}` : profitLoss
}

export const getCashInfoBoxData = (
  data,
  width?: number,
  height?: number,
  customInfoBoxTitleStyle?: StyleProp<TextStyle>,
  customInfoBoxValueStyle?: StyleProp<TextStyle>,
  customInfoBoxContainerStyle?: StyleProp<TextStyle>
) => [
  {
    title: CASH_INFO_BOX.SESSIONS_PLAYED,
    value: data?.sessionCount,
    width,
    height,
    backgroundColor: colors.palette.purpleAFF,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    customInfoBoxContainerStyle
  },
  {
    title: CASH_INFO_BOX.TOP_HAND,
    value: data?.topHand?.player_cards,
    width,
    height,
    chipContent: addPlusSign(kConverter(data?.topHand?.profit_loss), data?.topHand?.profit_loss),
    isTopHand: true,
    backgroundColor: colors.palette.green9B0,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    customInfoBoxContainerStyle
  },
  {
    title: CASH_INFO_BOX.HANDS_PLAYED,
    value: data?.totalHands === '0' ? '-' : `${data?.totalHands}+`,
    width,
    height,
    isDecorator: data?.totalHands === '0' ? false : true,
    backgroundColor: colors.palette.yellowFAF,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    customInfoBoxContainerStyle
  },
  {
    title: CASH_INFO_BOX.WIN_RATE,
    value: typeof data?.winRate === 'number' && data?.winRate !== 0 ? `${Math.round(data?.winRate)} BB` : '-',
    width,
    height,
    backgroundColor: colors.palette.redFFC,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    customInfoBoxContainerStyle
  }
]
