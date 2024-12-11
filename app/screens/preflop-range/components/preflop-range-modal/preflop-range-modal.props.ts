export interface UserCardsType {
  cardCount: string
  amount: number
  threeBet: string
  raise: string
  call: string
  fold: string
  check: string
  wonCount: string
  timesWonPerc: string
}

export interface PreflopModalRef {
  show: (firstCard: string, secondCard: string, cardType: string) => Promise<void>
  hide: () => void
}

export interface PreflopRangeData {
  firstCard: string
  secondCard: string
  cardType: string
  userCards: UserCardsType
  top10PlayersCards: UserCardsType
}

export interface PreflopActionsComponentProps {
  headingText: string
  preflopActionData: UserCardsType
}

export enum PREFLOP_RANGE_MODAL_FILTERS_TITLE {
  ALL = 'ALL',
  BB = 'BB',
  SB = 'SB',
  UTG = 'UTG',
  UTG_PLUS = 'UTG+'
}

export enum PREFLOP_RANGE_MODAL_FILTERS_KEY {
  ALL = 'filterAll',
  BB = 'filterBB',
  SB = 'filterSB',
  UTG = 'filterUTG',
  UTG_PLUS = 'filterUTG+'
}

export enum PREFLOP_ACTIONS_ENUM {
  RAISE = 'Raise',
  CALL = 'Call',
  CHECK = 'Check',
  FOLD = 'Fold',
  THREE_BET = '3Bet'
}

export const PreflopActionSubText = {
  subText1: 'You were dealt ',
  subText2: 'times and won ',
  subText3: 'time'
}
