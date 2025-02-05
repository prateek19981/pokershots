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
interface AnalyzedTaggedHandsFilter {
  tag: string
  tag_id: string
  is_internal?: boolean
}

export interface AnalyzedTaggedHandsFilterResponse {
  data: AnalyzedTaggedHandsFilter[]
}

export interface AnalyzedTaggedHands {
  hand_id: string
  hand_start_time: string
  player_cards: string[]
  community_cards: string[]
  community_cards_rit: string[]
  community_cards_doubleboard: string[]
  small_blind: number
  big_blind: number
  profit_loss: number
  splash_drop_amount: number
  is_mega_splash: boolean
  ante: number
  is_bombpot: boolean
}

export interface AnalyzedTaggedHandsResponse {
  records: AnalyzedTaggedHands[]
  nextOffset: number
}
