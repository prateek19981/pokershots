export const FILTERS = [
  { title: 'Today', key: 'today', enabled: true, order: 1 },
  { title: 'Yesterday', key: 'yesterday', enabled: true, order: 2 },
  { title: 'Current Week', key: 'weekly', enabled: true, order: 3 },
  { title: 'Last Week', key: 'last_week', enabled: true, order: 4 }
]

export type HandRecord = {
  handId: any
  _index: string
  _source: {
    hand_id: number
    community_cards: string[]
    user_id: number
    big_blind: number
    community_cards_rit: string[]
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
  }
}

export type HandDetailsResponse = {
  rec_count: number
  record: HandRecord[]
}
