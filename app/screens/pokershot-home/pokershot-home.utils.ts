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
  height?: number,
  width?: number,
  customInfoBoxTitleStyle?: StyleProp<TextStyle>,
  customInfoBoxValueStyle?: StyleProp<TextStyle>
) => [
  {
    title: TOURNAMENT_INFO_BOX.NO_OF_TOURNAMENT,
    value: data?.noOfTournaments,
    backgroundColor: colors.palette.purpleAFF,
    height,
    width,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.TOURNAMENTS_WON,
    value: data?.tournamentWon,
    backgroundColor: colors.palette.green9B0,
    height,
    width,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.TOTAL_CASHES,
    value: getCommaSeparatedAmount(data?.totalCashes),
    backgroundColor: colors.palette.yellowFAF,
    height,
    width,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.ITM,
    value: data?.itmPercentage,
    backgroundColor: colors.palette.redFFC,
    height,
    width,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.ROI,
    value: data?.tournamentRoi,
    backgroundColor: colors.palette.pink4F5,
    height,
    width,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: TOURNAMENT_INFO_BOX.FT_FINISH,
    value: data?.tournamentRoi,
    backgroundColor: colors.palette.purple6FF,
    height,
    width,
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
  height?: number,
  width?: number,
  customInfoBoxTitleStyle?: StyleProp<TextStyle>,
  customInfoBoxValueStyle?: StyleProp<TextStyle>
) => [
  {
    title: CASH_INFO_BOX.SESSIONS_PLAYED,
    value: data?.sessionCount,
    backgroundColor: colors.palette.purpleAFF,
    height,
    width,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: CASH_INFO_BOX.TOP_HAND,
    value: data?.topHand?.player_cards,
    chipContent: addPlusSign(kConverter(data?.topHand?.profit_loss), data?.topHand?.profit_loss),
    isTopHand: true,
    backgroundColor: colors.palette.green9B0,
    height,
    width,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: CASH_INFO_BOX.HANDS_PLAYED,
    value: `${data?.totalHands}+`,
    backgroundColor: colors.palette.yellowFAF,
    height,
    width,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    title: CASH_INFO_BOX.WIN_RATE,
    value: typeof data?.winRate === 'number' ? `${Math.round(data?.winRate)} BB` : data?.winRate,
    backgroundColor: colors.palette.redFFC,
    height,
    width,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  }
]
