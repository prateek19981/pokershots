import React from 'react'
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native'

export type HandRecord = {
  handId: any
  _index: string
  _source: {
    hand_id: number
    community_cards: string[]
    user_id: number
    big_blind: number
    community_cards_rit: string[]
    community_cards_rit2: string[]
    session_id: string
    profit_loss: string
    profit_loss_bb: number
    hand_start_time: string
    player_cards: string[]
    splash_amount: number
    mega_splash_dropped: boolean
    bomb_ante: number
    is_bomb_pod: boolean
    is_hand_tagged: boolean
    is_tournament: boolean
    hand_features?: string[]
  }
}

export type HandListingSectionProps = {
  data: HandRecord[] | any
  renderHeaderComponent: () => React.ReactNode
  renderEmptyComponent: () => React.ReactNode
  renderFooterComponent: () => React.ReactNode
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void
  onEndReached: () => void
  selectedGameType: string
  onBookmarkClick: (handId: string) => void
  screenName?: string
  isTagBookmarked?: boolean
  isTournament?: boolean
  screenNameRef?: React.RefObject<string>
  isAnalyzedTaggedHands?: boolean
}
