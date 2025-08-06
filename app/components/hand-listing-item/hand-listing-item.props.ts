import { CardType } from '@poker-shots/assets'
import React from 'react'

export type HandData = {
  sessionId?: string
  is_tournament?: boolean
  handId: string
  startDateTime: string
  playerCards: CardType[]
  tableCards: CardType[]
  tableRitCards: CardType[]
  tableRit2Cards: CardType[]
  doubleBoardCards: CardType[]
  winLoss: string
  bigBlind: number
  splashAmount: number
  megaSplashDropped: boolean
  bombAnte: number
  isBombPot: boolean
  isHandTagged: boolean
  profit_loss_bb?: number
  hand_features?: string[]
  totalPots?: number
  total_pot_bb?: number
  winnerArray?: any[]
}

export type HandListingItemProps = {
  data: HandData
  isFirst: boolean
  isLast: boolean
  selectedGameType: string
  onBookmarkClick: (handId: string) => void
  screenName?: string
  isTournament?: boolean
  screenNameRef?: React.RefObject<string>
}

export type IconComponentProps = {
  isWinningAmountZero: boolean
  isWinning: boolean
}
