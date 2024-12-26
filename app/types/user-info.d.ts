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
}

// User rank object
export interface UserRank {
  user_id: number
  cumulative_score: number
  rank: string
  rank_difference: number
  record_date: string // Date in ISO format
  username: string
  avatar_img: string
  redirect: string
}