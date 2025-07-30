export interface HandInfoDetailsResponse {
  data: HandInfoData[]
}

interface HandInfoData {
  community_cards: string[]
  community_cards_rit: string[]
  community_cards_rit2: string[]
  rit_game: number
  hand_id: string
  big_blind: number
  total_pot: number
  summary: summaryDetails[]
  details: playerDetails[]
}

interface summaryDetails {
  player_cards: string[]
  player_username: string
  player_position: string
  player_win_type: string
  player_won_amount: number
  profit_bb: string
  ev_chop_details_all?: object
  splash_details?: object
}

interface playerDetails {
  preflop: overviewDetails
  flop: overviewDetails
  turn: overviewDetails
  river: overviewDetails
}

interface overviewDetails {
  board_cards: string[]
  actions: actionDetails[]
}

interface actionDetails {
  action: string
  amount: string
  amount_bb: string
  position: string
  username: string
}
