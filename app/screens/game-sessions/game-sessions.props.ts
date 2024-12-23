export const FILTERS = [
  { title: 'Today', key: 'filterToday', enabled: true, order: 1 },
  { title: 'Yesterday', key: 'filterYesterday', enabled: true, order: 2 },
  { title: 'Current Week', key: 'filterCurrentWeek', enabled: true, order: 3 },
  { title: 'Last Week', key: 'filterLastWeek', enabled: true, order: 4 },
  { title: 'Custom', key: 'filterCustom', enabled: true, order: 5 }
]

export interface IFilterDetails {
  filterToday: boolean
  filterYesterday: boolean
  filterCurrentWeek: boolean
  filterLastWeek: boolean
  filterCustom: boolean
}

export interface FilterStore {
  filterDetails: IFilterDetails
  applyFilter: (filter: Partial<IFilterDetails>) => void
}

export const defaultFilterDetails = {
  filterToday: false,
  filterYesterday: false,
  filterCurrentWeek: true,
  filterLastWeek: false,
  filterCustom: false
}

export interface CashgameSessionsResponse {
  data: CashgameSessionsData
}

export interface CashgameSessionsData {
  sessionCount: number
  records: Records[]
}
export interface Records {
  minigames_type_id: string
  session_start_time: string
  big_blind: number
  small_blind: number
  total_buyin: string
  number_of_hands: number
  win_amount: string
  profit_loss_bb: string
}

export interface TopHandInfo {
  minigame_type_id: number
  user_id: number
  hand_played_date: number
  small_blind: string
  big_blind: number
  community_cards: string[]
  community_cards_rit: string[]
  win: string
  profit_loss: number
  player_cards: string
  hand_history_id: number
  rank: number
  win_type: string
  period: number
  mapping_id: string
  table_cards: string[]
  is_rit_game: boolean
  created_at: string
  win_type_rit: string
}

export interface GetTopHandsResponse {
  topHands: TopHandInfo[]
}
