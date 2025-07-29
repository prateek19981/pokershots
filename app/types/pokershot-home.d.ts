/* eslint-disable no-use-before-define */
export interface PokerShotSummaryResponse {
  data: PlayerData[]
}

// Player data object
export interface PlayerData {
  timePlayed: string
  totalHands: string
  winRate: string
  sessionCount: string
  topHand: TopHand
  megaSplashVisible: boolean
  supremeHandVisible: boolean
  evWinRate?: number
}

// Top hand object
export interface TopHand {
  hand_id: string
  is_mega_splash: boolean
  community_cards: string[]
  splash_drop_amount: number
  user_id: number
  big_blind: number
  community_cards_rit: string[]
  community_cards_rit2?: string[]
  session_id: string
  profit_loss: number
  hand_start_time: number // This is a timestamp in milliseconds
  player_cards: string[]
}
