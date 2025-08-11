// API status
export const API_ERROR = 'error'
export const API_OK = 'ok'
export const API_SUCCESS = 'success'

export const API_RESPONSE_TYPE = 'json'

// API name constant
export const API_PATH = {
  GET_USER_PATH: '/user/v1/details',
  GET_FAQ_GLOSSARY_PATH: '/v1/faqglossary',
  GET_POKER_SHOT_SUMMARY: '/cash/v1/overview',
  GET_PREFLOP_MODAL_DATA_PATH: '/gameplayguides/v2/whole-card-matrix',
  GET_CASHGAME_SESSIONS: '/handhistory/v2/details',
  GET_OPPONENT_STATS: '/myperformance/v1/byopponents',
  GET_OPPONENT_OVERALL_STATS: '/myperformance/v1/byopponentsaggstats',
  GET_HAND_INFO_DETAILS: '/cashgame/v2/handdetails',
  GET_TOP_HANDS: '/cashgame/v1/top-hands',
  GET_PROFIT_LOSS: '/v1/profit-loss/graph',
  GET_PROFIT_LOSS_TOURNAMENT: '/v1/tournament/profit-loss/graph',
  GET_HANDS_HISTORY: '/cashgame/v4/handhistory',
  GET_BOTTOM_SHEET_HANDS_LIST: 'v2/sensei/analyze-tag-hands',
  TOURNAMENT_DATA: '/v2/tournament/winner-details',
  SEARCH_AND_COMPARE: '/v2/leaderboard/skill-score/search',
  GET_PERFORMANCE_BY_DEVICE: '/myperformance/v2/byenv/bydevice',
  GET_PERFORMANCE_BY_SESSION_LENGTH: '/myperformance/v2/byenv/session-length',
  GET_PERFORMANCE_BY_TIME_OF_DAY: '/myperformance/v2/byenv/time-of-day',
  GET_PERFORMANCE_BY_NO_OPPONENTS: '/myperformance/v2/byenv/no-opponents',
  HAND_HISTORY: '/cashgame/v2/handhistory',
  HAND_REPLAYER: '/handhistory/v2/replay',
  ASK_BAAZI_CHAT: '/v1/ask-baazi/request',
  GET_USER_TAGS: 'user/v2/tags',
  CREATE_UPDATE_USER_TAG: '/user/v2/tags/manage',
  EDIT_USER_TAG: 'v2/tags/edit',
  DELETE_USER_TAG: 'v2/tags/delete',
  REORDER_TAGS: 'v2/analyze-tag-hands/reorder',
  GET_STATS: '/v2/stats/',
  GET_OFP_STATS: '/v1/stats/open-face-poker',
  GET_TOURNAMENT_OVERVIEW: 'tournament/v1/overview',
  GET_TOURNAMENT_SESSIONS: '/tournament/v4/tournamentdetails',
  GET_TOURNAMENT_HAND_DETAIL: '/tournament/v1/tournamenthanddetails',
  GET_ODDS: '/tools/v1/poker-odds',
  GET_ANALYZED_TAGGED_HANDS_FILTERS: 'v2/analyze-tag-hands/filters',
  GET_ANALYZED_TAGGED_HANDS: 'v3/analyze-tag-hands',
  GET_STREAM_DATA: '/v2/ask-baazi/stream-request',
  GET_SENSEI_HISTORY: '/v1/ask-baazi/chat-history'
}

// Axios config
export const API_TIMEOUT = 10000
export const AUTH_API_TIMEOUT = 15000
export const KYC_INIT_API_TIMEOUT = 30000
export const LOCATION_CHECK_API_TIMEOUT = 20000

export const INSTANCE_MAX_TIMEOUT = 120000
export const API_CONFIG = {
  timeout: INSTANCE_MAX_TIMEOUT,
  headers: {
    'Authorization': '',
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
}

export const WEBSOCKET_URL = 'wss://centrifugo.pokerbaazi.com/connection/websocket'

export const MAX_RETRY = 2

// This time is in ms and decides how many ms before expiration token should be refreshed
// Keeping 10 minutes instead of 60 to handle few edge cases where token might expire just before reaching the server
export const REFRESH_TOKEN_TIME = 10 * 60 * 1000

export const RETRY_APIS = []
