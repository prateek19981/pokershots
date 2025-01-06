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

export const PREFLOP_RANGE_MODAL_FILTERS = [
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.ALL, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.ALL, enabled: true, order: 1 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.BB, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.BB, enabled: true, order: 2 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.SB, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.SB, enabled: true, order: 3 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.UTG, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.UTG, enabled: true, order: 4 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.UTG_PLUS, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.UTG_PLUS, enabled: true, order: 5 }
]

export type PreflopAction = {key: PREFLOP_ACTIONS_ENUM; value: UserCardsType[keyof UserCardsType]}
