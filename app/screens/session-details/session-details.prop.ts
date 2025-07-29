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
    community_cards_rit2?: string[]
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

export type HandDetailsResponse = {
  rec_count: number
  record: HandRecord[]
}

export enum SORT_CATEGORIES {
  LATEST_TO_OLDEST = 'Latest to oldest',
  OLDEST_TO_LATEST = 'Oldest to latest',
  WINNINGS_MAX_TO_MIN = 'Winnings: Max to Min',
  WINNINGS_MIN_TO_MAX = 'Winnings: Min to Max'
}

export const SORT_CATEGORY_LIST = [
  SORT_CATEGORIES.LATEST_TO_OLDEST,
  SORT_CATEGORIES.OLDEST_TO_LATEST,
  SORT_CATEGORIES.WINNINGS_MAX_TO_MIN,
  SORT_CATEGORIES.WINNINGS_MIN_TO_MAX
]
