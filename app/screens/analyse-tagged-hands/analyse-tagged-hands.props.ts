import { colors } from '@poker-shots/theme'
import { StyleProp, TextStyle } from 'react-native'
import { webStyles } from './analyse-tagged-hands.module.styles'

export const AnalyseTaggedHandsStatic = {
  HandsText: 'Hands',
  screenHeaderTitle: 'Analyse Tagged Hands'
}

export enum ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM {
  ALL = 'All',
  TOP_HAND = 'Top Hand',
  FLUSH = 'Flush',
  BEST_HAND = 'Best Hand',
  BAD_BEAT_GIVEN = 'Bad Beat Given'
}

export enum ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM {
  ALL = 'filterAll',
  TOP_HAND = 'filterTopHand',
  FLUSH = 'filterFlush',
  BEST_HAND = 'filterBestHand',
  BAD_BEAT_GIVEN = 'filterBadBeatGiven'
}

export enum SORT_CATEGORIES {
  LATEST_TO_OLDEST = 'Latest to oldest',
  OLDEST_TO_LATEST = 'Oldest to latest',
  WINNINGS_MAX_TO_MIN = 'Winnings: Max to Min',
  WINNINGS_MIN_TO_MAX = 'Winnings: Min to Max'
}

export enum GAME_TYPES {
  CASH_GAME = 'cashgame',
  TOURNAMENT = 'tournament'
}

interface AnalyzedTaggedHandsFilter {
  tag: string
  tag_id: string
  is_internal?: boolean
}

export interface AnalyzedTaggedHandsFilterResponse {
  data: AnalyzedTaggedHandsFilter[]
}

export const gameTypeList = [GAME_TYPES.CASH_GAME, GAME_TYPES.TOURNAMENT]

export interface AnalyzedTaggedHands {
  handId: string
  sessionId: string
  startDateTime: string
  playerCards: string[]
  communityCards: string[]
  communityCardsRit: string[]
  doubleBoardCards: string[]
  smallBlind: number
  bigBlind: number
  winLoss: number
  splashAmount: number
  megaSplashDropped: boolean
  ante: number
  isBombPot: boolean
  isHandTagged: boolean
  profit_loss_bb: number
}

export interface AggregatedData {
  number_of_hands: number
  lost_percentage: number
  win_percentage: number
  win_amount: number
  win_rate: number
}

export interface AnalyzedTaggedHandsResponse {
  aggregatedData: AggregatedData
  records: AnalyzedTaggedHands[]
  nextOffset: number
}

export enum ANALYZED_INFO_BOX {
  NUMBER_OF_HANDS = 'Number of Hands',
  WINNING_AMOUNT = 'Winning Amount',
  WINNING_LOSING_HANDS = 'Winning / Losing Hands',
  WIN_RATE = 'Win Rate'
}
export const getAnalyzedInfoBoxData = (
  data,
  width?: number,
  height?: number,
  customInfoBoxTitleStyle?: StyleProp<TextStyle>,
  customInfoBoxValueStyle?: StyleProp<TextStyle>,
  isWeb?: boolean
) => {
  const winAmount = data?.win_amount

  return [
    {
      title: ANALYZED_INFO_BOX.NUMBER_OF_HANDS,
      value: data?.number_of_hands,
      width: isWeb ? '' : width,
      height: isWeb ? 96 : height,
      backgroundColor: colors.palette.purpleAFF,
      customInfoBoxTitleStyle: isWeb ? webStyles.CustomInfoBoxTitleStyle : customInfoBoxTitleStyle,
      customInfoBoxValueStyle: isWeb ? webStyles.CustomInfoBoxValueStyle : customInfoBoxValueStyle,
      customInfoBoxContainerStyle: isWeb ? webStyles.CustomInfoBoxContainerStyle : ''
    },
    {
      title: ANALYZED_INFO_BOX.WINNING_AMOUNT,
      value: parseInt(winAmount) === 0 ? '-' : winAmount,
      width: isWeb ? '' : width,
      height: isWeb ? 96 : height,
      backgroundColor: colors.palette.green9B0,
      customInfoBoxTitleStyle: isWeb ? webStyles.CustomInfoBoxTitleStyle : customInfoBoxTitleStyle,
      customInfoBoxValueStyle: isWeb ? webStyles.CustomInfoBoxValueStyle : customInfoBoxValueStyle,
      customInfoBoxContainerStyle: isWeb ? webStyles.CustomInfoBoxContainerStyle : ''
    },
    {
      title: ANALYZED_INFO_BOX.WINNING_LOSING_HANDS,
      value: `${isNaN(Math.round(data?.win_percentage)) ? '-' : Math.round(data?.win_percentage)}% / ${
        isNaN(Math.round(data?.lost_percentage)) ? '-' : Math.round(data?.lost_percentage)
      }%`,
      width: isWeb ? '' : width,
      height: isWeb ? 96 : height,
      backgroundColor: colors.palette.yellowFAF,
      customInfoBoxTitleStyle: isWeb ? webStyles.CustomInfoBoxTitleStyle : customInfoBoxTitleStyle,
      customInfoBoxValueStyle: isWeb ? webStyles.CustomInfoBoxValueStyle : customInfoBoxValueStyle,
      customInfoBoxContainerStyle: isWeb ? webStyles.CustomInfoBoxContainerStyle : ''
    },
    {
      title: ANALYZED_INFO_BOX.WIN_RATE,
      value: data?.win_rate !== 0 ? `${Math.round(data?.win_rate)} BB` : '-',
      width: isWeb ? '' : width,
      height: isWeb ? 96 : height,
      backgroundColor: colors.palette.redFFC,
      customInfoBoxTitleStyle: isWeb ? webStyles.CustomInfoBoxTitleStyle : customInfoBoxTitleStyle,
      customInfoBoxValueStyle: isWeb ? webStyles.CustomInfoBoxValueStyle : customInfoBoxValueStyle,
      customInfoBoxContainerStyle: isWeb ? webStyles.CustomInfoBoxContainerStyle : ''
    }
  ]
}
