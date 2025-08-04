import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'
import { CardType } from '../../assets/images/images-poker-cards'
import React from 'react'

export type RivalHandData = {
  sessionId?: string
  is_tournament?: boolean
  handId: string
  startDateTime: string
  playerCards: CardType[]
  tableCards: CardType[]
  tableRitCards: CardType[]
  doubleBoardCards: CardType[]
  winLoss: string
  bigBlind: number
  splashAmount: number
  megaSplashDropped: boolean
  bombAnte: number
  isBombPot: boolean
  isHandTagged: boolean
  profit_loss_bb: number
  totalPots?: number
  total_pot_bb?: number
  winnerArray?: any[]
  hand_features?: string[]
}

export type RivalHandListingSectionProps = {
  data: RivalHandData[]
  renderHeaderComponent: () => React.ReactNode
  renderEmptyComponent: () => React.ReactNode
  renderFooterComponent: () => React.ReactNode
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void
  onEndReached: () => void
  selectedGameType: string
  onBookmarkClick: (handId: string) => void
  isTagBookmarked?: boolean
  isTournament?: boolean
  screenNameRef?: React.RefObject<string>
  isAnalyzedTaggedHands?: boolean
  screenName?: string
  handleWinnerData?: any
  setIsWinnersSheetVisible?: any
  isRivalHand?: boolean
}