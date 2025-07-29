export const FILTERS = [
  { title: 'Today', key: 'today', enabled: true, order: 1 },
  { title: 'Yesterday', key: 'yesterday', enabled: true, order: 2 },
  { title: 'Current Week', key: 'weekly', enabled: true, order: 3 },
  { title: 'Last Week', key: 'last_week', enabled: true, order: 4 },
  { title: 'Custom', key: 'custom', enabled: true, order: 5 }
]

export interface IFilterDetails {
  today: boolean
  yesterday: boolean
  weekly: boolean
  last_week: boolean
  custom: boolean
}

export interface FilterStore {
  filterDetails: IFilterDetails
  applyFilter: (filter: Partial<IFilterDetails>) => void
}

export const defaultFilterDetails = {
  today: false,
  yesterday: false,
  weekly: false,
  last_week: false,
  custom: false
}

export interface CashgameSessionsResponse {
  data: CashgameSessionsData
}

export interface CashgameSessionsData {
  sessionCount: number
  records: Records[]
  totalHandsCount: number
}

export interface Records {
  minigames_type_id: string
  session_start_time: string
  session_end_time: string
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
  community_cards_rit2?: string[]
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

export interface TournamentSessionsResponse {
  data: TournamentSessionsData
}
export interface TournamentSessionsData {
  total_records: number
  records: TournamentRecord[]
}

export interface TournamentRecord {
  _index: string
  _source: RecordDetails
}

export interface RecordDetails {
  minigames_type_id: number
  profit_loss: string
  rank: number
  total_buyin: string
  tournament_id: number
  tournament_name: string
  tournament_start_time: string
  user_id: number
}
export type ProfitLossResponse = {
  labels: string[] // Array of string values representing labels
  graphData: number[] // Array of number values representing graph data
  avgProfitLoss: number
  formattedSumProfitLoss: number
  avGraphData: number[]
  evGraphData: number[]
  YAxisLabels: number[]
  peakProfitLoss: string
  points_count: number
  formattedYAxisLabels?: string[]
}
