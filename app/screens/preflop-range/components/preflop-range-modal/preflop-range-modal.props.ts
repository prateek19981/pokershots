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
  show: (firstCard: string, secondCard: string, cardType: string, position: string, headingTxt?: string) => Promise<void>
  hide: () => void
  isVisible: boolean
}

export interface PreflopRangeData {
  firstCard: string
  secondCard: string
  cardType: string
  userCards: UserCardsType
  top10PlayersCards: UserCardsType
  position: string
  headingText?: string
}

export interface PreflopActionsComponentProps {
  headingText: string
  preflopActionData: UserCardsType
}

export enum PREFLOP_RANGE_MODAL_FILTERS_TITLE {
  ALL = 'ALL',
  BTN = 'BTN',
  BB = 'BB',
  SB = 'SB',
  UTG = 'UTG',
  CO = 'CO',
  UTG1 = 'UTG1'
}

export enum PREFLOP_RANGE_MODAL_FILTERS_KEY {
  ALL = 'ALL',
  BTN = 'BTN',
  BB = 'BB',
  SB = 'SB',
  UTG = 'UTG',
  CO = 'CO',
  UTG1 = 'UTG1'
}

export enum PREFLOP_ACTIONS_ENUM {
  RAISE = 'Raise',
  CALL = 'Call',
  CHECK = 'Check',
  FOLD = 'Fold',
  THREE_BET = '3Bet'
}

export const PreflopActionSubText = {
  subText1: 'They were dealt ',
  subText2: 'times and won ',
  subText3: 'time'
}

export const PREFLOP_RANGE_MODAL_FILTERS = [
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.ALL, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.ALL, enabled: true, order: 1 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.BTN, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.BTN, enabled: true, order: 2 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.BB, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.BB, enabled: true, order: 3 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.SB, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.SB, enabled: true, order: 4 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.UTG, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.UTG, enabled: true, order: 5 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.CO, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.CO, enabled: true, order: 6 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.UTG1, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.UTG1, enabled: true, order: 7 }
]

export interface IPreFlopFilterDetails {
  ALL: boolean
  BTN: boolean
  BB: boolean
  SB: boolean
  UTG: boolean
  CO: boolean
  UTG1: boolean
}

export const defaultPreFlopFilterDetails = {
  ALL: true,
  BTN: false,
  BB: false,
  SB: false,
  UTG: false,
  CO: false,
  UTG1: false
}

export interface PreFlopFilterStore {
  filterDetails: IPreFlopFilterDetails
  applyFilter: (filter: Partial<IPreFlopFilterDetails>) => void
}

export type PreflopAction = { key: PREFLOP_ACTIONS_ENUM; value: UserCardsType[keyof UserCardsType] }
