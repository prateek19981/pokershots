export const AnalyseTaggedHandsStatic = {
  HandsText: 'Hands (123)',
  screenHeaderTitle: 'Analyse Tagged Hands',
}

export const handsData = [
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594960',
    'startDateTime': '2024-11-26 16:26:19',
    'tableRit': false,
    'winLoss': '-50',
    'playerCards': [
      'KS',
      '6H'
    ],
    'tableCards': [],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': false,
    'megaSplashDropped': false,
    'splashAmount': 0,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594959',
    'startDateTime': '2024-11-26 16:23:16',
    'tableRit': false,
    'winLoss': '-100',
    'playerCards': [
      '10S',
      'JD'
    ],
    'tableCards': [
      '6H',
      'JH',
      '2H',
      'QS',
      '8H'
    ],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': true,
    'megaSplashDropped': true,
    'splashAmount': 10000,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594958',
    'startDateTime': '2024-11-26 16:22:27',
    'tableRit': true,
    'winLoss': '-197',
    'playerCards': [
      'AS',
      '8D'
    ],
    'tableCards': [
      'JD',
      'QC',
      '6C',
      '3H',
      '5C'
    ],
    'tableRitCards': [
      '10S',
      '7S',
      'QD',
      'JC',
      '9S'
    ],
    'evUsed': false,
    'splashDropped': true,
    'megaSplashDropped': true,
    'splashAmount': 10000,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594935',
    'startDateTime': '2024-11-26 15:28:25',
    'tableRit': true,
    'winLoss': '15436',
    'playerCards': [
      '4H',
      'KS'
    ],
    'tableCards': [
      'AS',
      'KC',
      '8S',
      'QH',
      '4D'
    ],
    'tableRitCards': [
      '8D',
      '6H',
      '5C',
      '2C',
      'KH'
    ],
    'evUsed': false,
    'splashDropped': false,
    'megaSplashDropped': false,
    'splashAmount': 0,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594934',
    'startDateTime': '2024-11-26 15:28:02',
    'tableRit': false,
    'winLoss': '35',
    'playerCards': [
      '10D',
      '5C'
    ],
    'tableCards': [],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': false,
    'megaSplashDropped': false,
    'splashAmount': 0,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594933',
    'startDateTime': '2024-11-26 15:27:19',
    'tableRit': false,
    'winLoss': '170',
    'playerCards': [
      'QD',
      '8D'
    ],
    'tableCards': [
      'QS',
      '4H',
      '7C',
      '3S',
      '5D'
    ],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': true,
    'megaSplashDropped': true,
    'splashAmount': 40000,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594932',
    'startDateTime': '2024-11-26 15:26:30',
    'tableRit': false,
    'winLoss': '-100',
    'playerCards': [
      'AC',
      '9S'
    ],
    'tableCards': [
      'JS',
      '6S',
      'KH',
      '5C',
      '7S'
    ],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': true,
    'megaSplashDropped': true,
    'splashAmount': 10000,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  }
]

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
