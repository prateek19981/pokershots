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

interface TopScoresCash {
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
  SKILL_SCORE_BIGGEST_SCORE= 'SKILL_SCORE_BIGGEST_SCORE'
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

export const SearchListing: SearchListingProps[] =  [
  {
    'user_id': 292138,
    'username': 'Manish',
    'state': 'Uttar Pradesh',
    'avatar_img': '1003',
    'skill_score': 342,
    'skill_score_rank': 1
  },
  {
    'user_id': 291138,
    'username': 'Iron Man',
    'state': 'Uttar Pradesh',
    'avatar_img': '2',
    'skill_score': 1009,
    'skill_score_rank': 2
  },
  {
    'user_id': 292638,
    'username': 'FelineTrips',
    'state': 'Bihar',
    'avatar_img': '1003',
    'skill_score': 1342,
    'skill_score_rank': 3
  },
  {
    'user_id': 294771,
    'username': 'SwangoRay',
    'state': 'Uttar Pradesh',
    'avatar_img': '1003',
    'skill_score': 890,
    'skill_score_rank': 1307
  },
  {
    'user_id': 1988686,
    'username': 'bvsjaswanth',
    'state': 'Andhra Pradesh',
    'avatar_img': 'none',
    'skill_score': 842,
    'skill_score_rank': 2474
  },
  {
    'user_id': 905866,
    'username': 'jaswantbhuriya',
    'state': 'Madhya Pradesh',
    'avatar_img': '4',
    'skill_score': 740,
    'skill_score_rank': 4797
  },
  {
    'user_id': 3893616,
    'username': 'Jaswanthbvs',
    'avatar_img': '11',
    'skill_score': 694,
    'skill_score_rank': 5889
  },
  {
    'user_id': 2317416,
    'username': 'psychiatric_swan_bmg',
    'avatar_img': 'none',
    'skill_score': 660,
    'skill_score_rank': 6815
  },
  {
    'user_id': 2369785,
    'username': 'biswanathgarai6',
    'state': 'West Bengal',
    'avatar_img': '9',
    'skill_score': 633,
    'skill_score_rank': 7701
  },
  {
    'user_id': 4076885,
    'username': 'Blankswan787',
    'state': 'Karnataka',
    'avatar_img': '13',
    'skill_score': 627,
    'skill_score_rank': 7926
  },
  {
    'user_id': 892482,
    'username': 'jaswantsinghnegi',
    'state': 'Haryana',
    'avatar_img': '1',
    'skill_score': 578,
    'skill_score_rank': 10312
  },
  {
    'user_id': 4244674,
    'username': 'JonSwanson',
    'state': 'Haryana',
    'avatar_img': 'none',
    'skill_score': 564,
    'skill_score_rank': 11258
  },
  {
    'user_id': 3511152,
    'username': 'GeniusWand007',
    'state': 'Nagaland',
    'avatar_img': '12',
    'skill_score': 558,
    'skill_score_rank': 11664
  },
  {
    'user_id': 4152754,
    'username': 'Bhavyaaswani01',
    'avatar_img': '12',
    'skill_score': 550,
    'skill_score_rank': 12310
  },
  {
    'user_id': 2356965,
    'username': 'valid_aquamarine_swan_bmg',
    'avatar_img': 'none',
    'skill_score': 459,
    'skill_score_rank': 21166
  },
  {
    'user_id': 373441,
    'username': 'DABARYAJASWANT',
    'state': 'Rajasthan',
    'avatar_img': '23',
    'skill_score': 393,
    'skill_score_rank': 27566
  },
  {
    'user_id': 44169,
    'username': 'TheWhiteSwan',
    'state': 'Delhi',
    'avatar_img': '21',
    'skill_score': 383,
    'skill_score_rank': 28475
  },
  {
    'user_id': 809282,
    'username': 'paswan16',
    'state': 'Punjab',
    'avatar_img': '9',
    'skill_score': 375,
    'skill_score_rank': 29189
  },
  {
    'user_id': 3401827,
    'username': 'Jaswantsingh1',
    'state': 'Uttar Pradesh',
    'avatar_img': '4',
    'skill_score': 370,
    'skill_score_rank': 29651
  },
  {
    'user_id': 3597364,
    'username': 'Davidswan',
    'state': 'Karnataka',
    'avatar_img': 'none',
    'skill_score': 346,
    'skill_score_rank': 31644
  },
  {
    'user_id': 2446017,
    'username': 'piyushvaswani',
    'state': 'Maharashtra',
    'avatar_img': '18',
    'skill_score': 346,
    'skill_score_rank': 31689
  },
  {
    'user_id': 683837,
    'username': 'Aswani999',
    'state': 'Uttar Pradesh',
    'avatar_img': '3',
    'skill_score': 317,
    'skill_score_rank': 34278
  },
  {
    'user_id': 4749522,
    'username': 'Swan36',
    'state': 'Maharashtra',
    'avatar_img': 'none',
    'skill_score': 317,
    'skill_score_rank': 34327
  }
]

export const CareerData: CareerDataProps[] = [
  {
    'username': 'Donkbetmenot',
    'user_id': 1280327,
    'full_name': 'Pxxxxxxx Gxxx',
    'mobile': '96xxxxxx67',
    'image': 'none',
    'location': 'Haryana',
    'reg_date': '2020-04-10 13:44:19',
    'total_winnings': 220447,
    'tournament_cashed': 22,
    'tournament_won': 0,
    'tournament_played': 65,
    'ft_tournament': 0,
    'biggest_amount_won': 67489.703125,
    'skill_score': {
      'skill_score': 366,
      'skill_score_rank': 30064,
      'last_hundred_roi_percentile': 69,
      'last_hundred_itm_count_percentile': 798,
      'last_hundred_ft_count_percentile': 0,
      'last_hundred_Rank_1_percentile': 0,
      'last_hundred_cashes': 928,
      'last_hundred_biggest_score': 916,
      'user_id': 1280327,
      'username': 'Donkbetmenot',
      'state': 'Haryana',
      'avatar_img': 'none'
    },
    'recent_activities': [
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': 'WPT#20 SUPERSTACK 40L GTD',
        'rank': 66,
        'prize': 13489.7,
        'tournament_start_time': '11th Dec 2024 | 9:00 PM',
        'prize_coin_type_id': 1,
        'row_num': 1,
        'mapping_id': '1280327_1_1',
        'updated_at': 1733989627976,
        'date': '2024-12-11 21:00:00'
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': 'DAILY BOOST 2 LAC GTD',
        'rank': 38,
        'prize': 2600,
        'tournament_start_time': '6th Dec 2024 | 10:30 PM',
        'prize_coin_type_id': 1,
        'row_num': 2,
        'mapping_id': '1280327_1_2',
        'updated_at': 1733989627976,
        'date': '2024-12-06 22:30:00'
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': '(7-MAX) AFTERNOON BOOST 5 LAC GTD',
        'rank': 17,
        'prize': 7250,
        'tournament_start_time': '6th Dec 2024 | 1:30 PM',
        'prize_coin_type_id': 1,
        'row_num': 3,
        'mapping_id': '1280327_1_3',
        'updated_at': 1733989627976,
        'date': '2024-12-06 13:30:00'
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': 'THE PRIDE LITE 10 LAC GTD',
        'rank': 16,
        'prize': 9500,
        'tournament_start_time': '4th Dec 2024 | 7:30 PM',
        'prize_coin_type_id': 1,
        'row_num': 4,
        'mapping_id': '1280327_1_4',
        'updated_at': 1733989627976,
        'date': '2024-12-04 19:30:00'
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': 'THE ENDEAVOUR 50 LAC GTD',
        'rank': 153,
        'prize': 8925,
        'tournament_start_time': '3rd Dec 2024 | 8:00 PM',
        'prize_coin_type_id': 1,
        'row_num': 5,
        'mapping_id': '1280327_1_5',
        'updated_at': 1733989627976,
        'date': '2024-12-03 20:00:00'
      }
    ],
    'top_scores': [
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': 'THE MONEYMAKER 1CR GTD',
        'rank': 27,
        'prize': 54000,
        'tournament_start_time': '15th Sep 2024 | 6:00 PM',
        'prize_coin_type_id': 1,
        'row_num': 1,
        'mapping_id': '1280327_1_1',
        'updated_at': 1733989652636,
        'date': '2024-09-15 18:00:00'
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': 'THE PRIDE 30 LAC GTD',
        'rank': 24,
        'prize': 23100,
        'tournament_start_time': '11th Sep 2024 | 8:00 PM',
        'prize_coin_type_id': 1,
        'row_num': 2,
        'mapping_id': '1280327_1_2',
        'updated_at': 1733989652636,
        'date': '2024-09-11 20:00:00'
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': 'THE QUEST 30 LAC GTD',
        'rank': 30,
        'prize': 17925,
        'tournament_start_time': '29th Nov 2024 | 8:00 PM',
        'prize_coin_type_id': 1,
        'row_num': 3,
        'mapping_id': '1280327_1_3',
        'updated_at': 1733989652636,
        'date': '2024-11-29 20:00:00'
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': 'WPT#20 SUPERSTACK 40L GTD',
        'rank': 66,
        'prize': 13489.7,
        'tournament_start_time': '11th Dec 2024 | 9:00 PM',
        'prize_coin_type_id': 1,
        'row_num': 4,
        'mapping_id': '1280327_1_4',
        'updated_at': 1733989652636,
        'date': '2024-12-11 21:00:00'
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'tournament_name': 'DAILY LAST CHANCE 12 LAC GTD',
        'rank': 24,
        'prize': 12840,
        'tournament_start_time': '17th Jul 2024 | 11:30 PM',
        'prize_coin_type_id': 1,
        'row_num': 5,
        'mapping_id': '1280327_1_5',
        'updated_at': 1733989652636,
        'date': '2024-07-17 23:30:00'
      }
    ],
    'top_scores_cash': [
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'hand_played_date': 1726617600000,
        'small_blind': '50/100',
        'big_blind': 100,
        'community_cards': [
          'club_13',
          'spade_4',
          'spade_12',
          'heart_3',
          'heart_6'
        ],
        'community_cards_rit': [],
        'win': '16615.58',
        'profit_loss': 8087.79,
        'player_cards': 'diamond_12,diamond_3',
        'hand_history_id': 143777753,
        'rank': 1,
        'win_type': 'Two Pair',
        'period': 365,
        'mapping_id': '1280327_1_365_1',
        'table_cards': [
          'club_13,spade_4,spade_12,heart_3,heart_6'
        ],
        'is_rit_game': false,
        'created_at': '2024-09-18',
        'win_type_rit': ''
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'hand_played_date': 1726617600000,
        'small_blind': '50/100',
        'big_blind': 100,
        'community_cards': [
          'heart_7',
          'club_9',
          'club_14',
          'spade_8',
          'heart_12'
        ],
        'community_cards_rit': [],
        'win': '15810.00',
        'profit_loss': 8310,
        'player_cards': 'heart_11,spade_14',
        'hand_history_id': 143771730,
        'rank': 2,
        'win_type': 'One Pair',
        'period': 365,
        'mapping_id': '1280327_1_365_2',
        'table_cards': [
          'heart_7,club_9,club_14,spade_8,heart_12'
        ],
        'is_rit_game': false,
        'created_at': '2024-09-18',
        'win_type_rit': ''
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'hand_played_date': 1726617600000,
        'small_blind': '100/200',
        'big_blind': 200,
        'community_cards': [
          'heart_8',
          'club_5',
          'club_13',
          'club_2',
          'club_14'
        ],
        'community_cards_rit': [
          'heart_6',
          'heart_11',
          'spade_13',
          'spade_6',
          'club_8'
        ],
        'win': '15038.00',
        'profit_loss': 38,
        'player_cards': 'club_12,heart_13',
        'hand_history_id': 143781106,
        'rank': 3,
        'win_type': 'Flush',
        'win_type_rit': 'Two Pair',
        'period': 365,
        'mapping_id': '1280327_1_365_3',
        'table_cards': [
          'heart_8,club_5,club_13,club_2,club_14',
          'club_8,spade_6,spade_13,heart_11,heart_6'
        ],
        'is_rit_game': true,
        'created_at': '2024-09-18'
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'hand_played_date': 1726617600000,
        'small_blind': '100/200',
        'big_blind': 200,
        'community_cards': [
          'heart_6',
          'diamond_6',
          'diamond_4',
          'club_14',
          'heart_10'
        ],
        'community_cards_rit': [],
        'win': '13468.41',
        'profit_loss': 6666.41,
        'player_cards': 'club_6,spade_4',
        'hand_history_id': 143779420,
        'rank': 4,
        'win_type': 'Full House',
        'period': 365,
        'mapping_id': '1280327_1_365_4',
        'table_cards': [
          'heart_6,diamond_6,diamond_4,club_14,heart_10'
        ],
        'is_rit_game': false,
        'created_at': '2024-09-18',
        'win_type_rit': ''
      },
      {
        'minigame_type_id': 1,
        'user_id': 1280327,
        'hand_played_date': 1721260800000,
        'small_blind': '250/500',
        'big_blind': 500,
        'community_cards': [
          'club_6',
          'club_11',
          'diamond_12',
          'heart_3'
        ],
        'community_cards_rit': [],
        'win': '9494.40',
        'profit_loss': 4744.4,
        'player_cards': 'club_9,club_12',
        'hand_history_id': 121124933,
        'rank': 5,
        'period': 365,
        'mapping_id': '1280327_1_365_5',
        'table_cards': [
          'club_6,club_11,diamond_12,heart_3'
        ],
        'is_rit_game': false,
        'created_at': '2024-07-18',
        'win_type': '',
        'win_type_rit': ''
      }
    ]
  },
  {
    'username': 'Piyu90',
    'user_id': 291138,
    'full_name': 'Nxxx Nxxx',
    'mobile': '91xxxxxx77',
    'image': '1',
    'location': '',
    'reg_date': '2018-05-17 03:48:55',
    'skill_score': {
      'skill_score': 0,
      'skill_score_rank': 0,
      'last_hundred_roi_percentile': 0,
      'last_hundred_itm_count_percentile': 0,
      'last_hundred_ft_count_percentile': 0,
      'last_hundred_Rank_1_percentile': 0,
      'last_hundred_cashes': 0,
      'last_hundred_biggest_score': 0
    },
    'recent_activities': [],
    'top_scores': [],
    'top_scores_cash': []
  }
]