/* eslint-disable no-use-before-define */
// Root object
export interface UserInfoResponse {
  status: string
  api_version: string
  api_code: number
  response: ResponseData
}

// Response object
export interface ResponseData {
  data: UserData[]
}

// User data object
export interface UserData {
  username: string
  first_name: string
  last_name: string
  mobile: string
  avatar_img: string
  user_state: string
  playing_since: string
  rank: UserRank
  user_skill_score: {
    user_id: number
    skill_score: number
    skill_score_rank: number
    score_diff?: number
    rank_diff?: number
  }
  user_id: number
  preferred_game_type: string
}

type Range<N extends number, A extends unknown[] = []> = A['length'] extends N ? A['length'] : A['length'] | Range<N, [unknown, ...A]>

// User rank object
export interface UserRank {
  user_id: number
  cumulative_score: number
  rank: string
  rank_difference: number
  record_date: string // Date in ISO format
  username: string
  avatar_img: Exclude<Range<28>, 0>
  redirect: string
}
