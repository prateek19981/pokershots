import { colors } from '@poker-shots/theme'

export interface SearchListingProps {
  user_id?: number
  username: string
  state?: string
  avatar_img: string
  skill_score: number
  skill_score_rank: number
}

export enum CAREER_TAB_ITEMS {
  None = 'None',
  Cash = 'Cash Games',
  Tour = 'Tournaments',
  Aof = 'All-in or Fold',
  OFP = 'OFP',
  TourCareer = 'Tournament Career'
}

export enum SHOTS_GAME_STATS_GAME_TYPE {
  ZOOM_GAME = 'zoom',
  All_IN_OR_FOLD = 'allin-fold',
  CASH = 'cash',
  TOURNAMENT = 'tournament',
  OFP = 'ofp',
  BBC = 'bbc'
}

export interface ShotsGameStatsInterface {
  vpip: number
  pfr: number
  wtsd: number
  wsd: number
  steal: number
  checkRaise: number
  threeBet: number
  foldToThreeBet: number
  cbet: number
  foldToCbet: number
  allin: number
  ats: number
  fold: number
  fta: number
  timestamp: number
}

export const InitialStatsData: ShotsGameStatsInterface = {
  allin: 0,
  cbet: 0,
  checkRaise: 0,
  fold: 0,
  foldToCbet: 0,
  foldToThreeBet: 0,
  fta: 0,
  pfr: 0,
  steal: 0,
  threeBet: 0,
  ats: 0,
  vpip: 0,
  wsd: 0,
  wtsd: 0,
  timestamp: 0
}

export interface UserBasicInfo {
  user_id?: number
  username?: string
  state?: string
  avatar_img?: string
  skill_score: number
  skill_score_rank: number
}

interface SkillScore extends UserBasicInfo {
  last_hundred_roi_percentile: number
  last_hundred_itm_count_percentile: number
  last_hundred_ft_count_percentile: number
  last_hundred_Rank_1_percentile: number
  last_hundred_cashes: number
  last_hundred_biggest_score: number
}

export interface TournamentData {
  user_id: number
  username?: string
  minigame_type_id: number
  tournament_name: string
  rank: number
  prize: number
  tournament_start_time: string
  prize_coin_type_id: number
  row_num: number
  mapping_id: string
  updated_at: number
  date: string
}

type RecentActivity = TournamentData

type TopScore = TournamentData

export interface TopScoresCash {
  user_id: number
  username?: string
  state?: string
  avatar_img?: string
  minigame_type_id: number
  hand_played_date: number
  small_blind: string
  big_blind: number
  community_cards: string[]
  community_cards_rit: string[]
  community_cards_rit2?: string[]
  win: string
  profit_loss: number
  player_cards: string
  rank: number
  hand_history_id: number
  win_type: string
  win_type_rit?: string
  period: number
  mapping_id: string
  table_cards: string[]
  is_rit_game: boolean
  created_at: string
}

export interface CareerDataProps {
  user_id: number
  username: string
  state?: string
  avatar_img?: string
  full_name?: string
  mobile?: string
  image?: string
  location?: string
  reg_date?: string
  total_winnings?: number
  tournament_cashed?: number
  tournament_won?: number
  tournament_played?: number
  ft_tournament?: number
  biggest_amount_won?: number
  skill_score?: SkillScore
  recent_activities?: RecentActivity[]
  top_scores?: TopScore[]
  top_scores_cash?: TopScoresCash[]
}

export enum StatKeysType {
  // OFP
  HANDS = 'hands',
  RPH = 'rph',
  FANTASY = 'fantasy',
  REFANTASY = 'refantasy',
  FOUL = 'foul',
  ENTERING_FANTASY = 'enteringFantasy',

  // CASH
  VPIP = 'VPIP',
  PFR = 'PFR',
  TBET = 'TBET',
  FTTBET = 'FTTBET',
  CBET = 'CBET',
  FTCBET = 'FTCBET',
  STEAL = 'STEAL',
  CR = 'CR',
  WTSD = 'WTSD',
  WSD = 'WSD',

  // AOF
  ALLIN = 'ALLIN',
  FOLD = 'FOLD',
  ATS = 'ATS',
  FTA = 'FTA',

  // BBC
  BBC_RUN_METER = 'BBC_RUN_METER',
  BBC_SHOWDOWN = 'BBC_SHOWDOWN',
  BBC_GIVEN = 'BBC_GIVEN',
  BBC_RECEIVED = 'BBC_RECEIVED',

  // SKILL SCORE LABELS
  SKILL_SCORE_ITM = 'SKILL_SCORE_ITM',
  SKILL_SCORE_ROI = 'SKILL_SCORE_ROI',
  SKILL_SCORE_WINNINGS = 'SKILL_SCORE_WINNINGS',
  SKILL_SCORE_FT = 'SKILL_SCORE_FT',
  SKILL_SCORE_FIRST_RANK = 'SKILL_SCORE_FIRST_RANK',
  SKILL_SCORE_BIGGEST_SCORE = 'SKILL_SCORE_BIGGEST_SCORE'
}

export interface IStatsItem {
  infoHeader: string
  infoMessage: string
  statKey: StatKeysType
}

export const SKILL_SCORE_LABEL_INFO_DATA: Array<IStatsItem> = [
  {
    infoHeader: 'pokerShots.skillScoreLabelITMHeader',
    infoMessage: 'pokerShots.skillScoreLabelITMMessage',
    statKey: StatKeysType.SKILL_SCORE_ITM
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelROIHeader',
    infoMessage: 'pokerShots.skillScoreLabelROIMessage',
    statKey: StatKeysType.SKILL_SCORE_ROI
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelWinningsHeader',
    infoMessage: 'pokerShots.skillScoreLabelWinningsMessage',
    statKey: StatKeysType.SKILL_SCORE_WINNINGS
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelFTHeader',
    infoMessage: 'pokerShots.skillScoreLabelFTMessage',
    statKey: StatKeysType.SKILL_SCORE_FT
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelFirstRankHeader',
    infoMessage: 'pokerShots.skillScoreLabelFirstRankMessage',
    statKey: StatKeysType.SKILL_SCORE_FIRST_RANK
  },
  {
    infoHeader: 'pokerShots.skillScoreLabelBiggestScoreHeader',
    infoMessage: 'pokerShots.skillScoreLabelBiggestScoreMessage',
    statKey: StatKeysType.SKILL_SCORE_BIGGEST_SCORE
  }
]

export const STATS_CONFIG = {
  vpip: {
    color: colors.palette.green11,
    label: 'VPIP'
  },
  pfr: {
    color: colors.palette.blueE7,
    label: 'PFR'
  },
  threeBet: {
    color: colors.palette.red4C,
    label: '3-Bet'
  },
  foldToThreeBet: {
    color: colors.palette.orangeLight,
    label: 'Fold to 3-Bet'
  },
  cbet: {
    color: colors.palette.green11,
    label: 'C-Bet'
  },
  foldToCbet: {
    color: colors.palette.blueE7,
    label: 'Fold to C-Bet'
  },
  steal: {
    color: colors.palette.red4C,
    label: 'Steal'
  },
  checkRaise: {
    color: colors.palette.orangeLight,
    label: 'Check Raise'
  },
  wsd: {
    color: colors.palette.green11,
    label: 'WSD'
  },
  wtsd: {
    color: colors.palette.blueE7,
    label: 'WTSD'
  },
  ats: {
    color: colors.palette.yellow42,
    label: 'ATS'
  },
  allin: {
    color: colors.palette.green09,
    label: 'All-In'
  },
  fold: {
    color: colors.palette.redD5,
    label: 'Fold'
  },
  fta: {
    color: colors.palette.lightblue,
    label: 'FTA'
  },
  fantasy: {
    color: colors.palette.yellow42,
    label: 'Fantasy'
  },
  reFantasy: {
    color: colors.palette.green09,
    label: 'Re-Fantasy'
  },
  foul: {
    color: colors.palette.redD5,
    label: 'Foul'
  },
  rph: {
    color: colors.palette.lightblue,
    label: 'RPH'
  }
}

export interface ShotsOFPGameStatsInterface {
  totalHandsPlayed: number
  rph: number
  foulPercent: number
  fantasyPercent: number
  refantasyPercent: number
  fantasyQQPercent: number
  fantasyKKPercent: number
  fantasyAAPercent: number
  fantasyTOKPercent: number
  timestamp: number
}

export const InitialOFPStatsData: ShotsOFPGameStatsInterface = {
  totalHandsPlayed: 0,
  rph: 0,
  fantasyTOKPercent: 0,
  fantasyAAPercent: 0,
  fantasyKKPercent: 0,
  fantasyQQPercent: 0,
  fantasyPercent: 0,
  refantasyPercent: 0,
  foulPercent: 0,
  timestamp: 0
}

interface UserStatDataProp {
  vpip: number
  pfr: number
  wtsd: number
  wsd: number
  steal: number
  checkRaise: number
  threeBet: number
  foldToThreeBet: number
  cbet: number
  foldToCbet: number
  allin: number
  ats: number
  fold: number
  fta: number
  timestamp: number
}

export const CashUserStatsData: UserStatDataProp = {
  allin: 0,
  ats: 33,
  cbet: 67,
  checkRaise: 0,
  fold: 13,
  foldToCbet: 0,
  foldToThreeBet: 0,
  fta: 0,
  pfr: 11,
  steal: 33,
  threeBet: 50,
  timestamp: 1734943452471,
  vpip: 53,
  wsd: 58,
  wtsd: 58
}

export const OFPUserStatsData: ShotsOFPGameStatsInterface = {
  fantasyAAPercent: 50,
  fantasyKKPercent: 10,
  fantasyPercent: 0,
  fantasyQQPercent: 10,
  fantasyTOKPercent: 30,
  foulPercent: 0,
  refantasyPercent: 0,
  rph: 0,
  timestamp: 1734943603901,
  totalHandsPlayed: 0
}

export interface TopScoresCashDataProps {
  bigBlind: number
  date: string
  isRIT: boolean
  playerCards: string[]
  tableCards: string[]
  tableCardsRIT: string[]
  win: string
  winResultType: [] | string[]
  winType: string[] | string
}
