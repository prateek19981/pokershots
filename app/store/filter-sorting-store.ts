import { create } from 'zustand'
import { SortByEnum } from '../components/sorting-filter-modal/sorting-filter-modal.presets'

export const TOURNEY_STATUS = {
  'Register': 1,
  'Un-Register': 2,
  'Late-Register': 4,
  'BuyIn Unavailable': 9,
  'finished': 6
}

export const defaultFilterValues = {
  isVisible: false,
  sortBy: SortByEnum.TIME_DESCENDING,

  gameTypeTexas: false,
  gameTypeSixPlo: false,
  gameTypeFivePlo: false,
  gameTypeFourPlo: false,
  gameTypeSuperHoldem: false,

  minBuyIn: 0,
  maxBuyIn: 300000,

  stakeLow: false,
  stakeMid: false,
  stakeHigh: false,

  totalFilterCount: 0
} as const

export interface IFilterStateType {
  isVisible: boolean
  sortBy: SortByEnum

  gameTypeTexas: boolean
  gameTypeSixPlo: boolean
  gameTypeFivePlo: boolean
  gameTypeFourPlo: boolean
  gameTypeSuperHoldem: boolean

  minBuyIn: number
  maxBuyIn: number

  stakeLow: boolean
  stakeMid: boolean
  stakeHigh: boolean

  totalFilterCount: 0
}

export interface IFilterStoreType extends IFilterStateType {
  showFilters: () => void
  hideFilters: () => void
  resetFilter: () => void
  applyFilter: (filterData: { [key: string]: any }) => void
  numberOfFilters: () => number
  formatCounter: () => number
  sortCounter: () => number
  stakeCounter: () => number
  getRequestParams: (isTournament: boolean) => { sortKey: string; order: string; gameType: string[]; stakes: string[] }
}

export type SortingFilterType = typeof defaultFilterValues

export const useFilterSortingStore = create<IFilterStoreType>((set, get) => ({
  // Initial State
  ...defaultFilterValues,

  showFilters: () => {
    set({
      isVisible: true
    })
  },

  hideFilters: () => {
    set({
      isVisible: false
    })
  },

  isFormatFilterEnabled: () => {
    const {
      gameTypeTexas,
      gameTypeSixPlo,
      gameTypeFivePlo,
      gameTypeFourPlo,
      gameTypeSuperHoldem
    } = get()
    return (
      (gameTypeTexas ||
        gameTypeSixPlo ||
        gameTypeFivePlo ||
        gameTypeFourPlo ||
        gameTypeSuperHoldem)
    )
  },

  isStakeFilterEnabled: () => {
    const { stakeLow,
      stakeMid,
      stakeHigh } = get()
    return stakeLow ||
      stakeMid ||
      stakeHigh
  },

  stakeCounter: () => {
    const { stakeLow,
      stakeMid,
      stakeHigh } = get()
    return [stakeLow,
      stakeMid,
      stakeHigh].filter(Boolean).length
  },

  formatCounter: () => {
    const { gameTypeTexas,
      gameTypeSixPlo,
      gameTypeFivePlo,
      gameTypeFourPlo,
      gameTypeSuperHoldem } = get()
    return [gameTypeTexas,
      gameTypeSixPlo,
      gameTypeFivePlo,
      gameTypeFourPlo,
      gameTypeSuperHoldem].filter(Boolean).length
  },

  sortCounter: () => {
    const {sortBy} = get()
    const isSortBychanged = JSON.stringify(defaultFilterValues?.sortBy) !== JSON.stringify(sortBy)
    return isSortBychanged ? 1 : 0
  },

  numberOfFilters: () => {
    const { stakeCounter, formatCounter, sortCounter } = get()
    return stakeCounter() + formatCounter() + sortCounter()
  },

  // Actions
  resetFilter: () => set(defaultFilterValues),
  applyFilter: (filterData: { [key: string]: any }) =>
    set((state) => ({ ...state, ...filterData, isVisible: false })),

  getRequestParams: (isTournament) => {
    const filterSortingDetails = get()
    const stakes: string[] = []
    let sortKey = ''
    let order = ''
    const timeKey = isTournament ? 'tournament_start_time' : 'session_start_time'
    const prizeKey =  isTournament ? 'amount_won' : 'win_amount'
    if (filterSortingDetails.stakeLow) {
      stakes.push('1BB', '2BB', '5BB', '10BB', '25BB')
    }
    if (filterSortingDetails.stakeMid) {
      stakes.push('50BB', '100BB', '200BB')
    }
    if (filterSortingDetails.stakeHigh) {
      stakes.push('250BB', '500BB', '1000BB', '2000BB')
    }
    if (stakes.length == 0) {
      stakes.push('all')
    }
    if (filterSortingDetails.sortBy == SortByEnum.TIME_DESCENDING) {
      order = 'desc'
      sortKey = timeKey
    }
    if (filterSortingDetails.sortBy == SortByEnum.TIME_ASCENDING) {
      order = 'asc'
      sortKey = timeKey
    }
    if (filterSortingDetails.sortBy == SortByEnum.PRIZE_HIGH_TO_LOW) {
      order = 'desc'
      sortKey = prizeKey
    }
    if (filterSortingDetails.sortBy == SortByEnum.PRIZE_LOW_TO_HIGH) {
      order = 'asc'
      sortKey = prizeKey
    }
    const gameType: string[] = []
    if (filterSortingDetails.gameTypeTexas) {
      gameType.push('1')
    }
    if (filterSortingDetails.gameTypeSuperHoldem) {
      gameType.push('21')
    }
    if (filterSortingDetails.gameTypeFourPlo) {
      gameType.push('2')
    }
    if (filterSortingDetails.gameTypeFivePlo) {
      gameType.push('17')
    }
    if (filterSortingDetails.gameTypeSixPlo) {
      gameType.push('20')
    }
    if (gameType.length == 0) {
      gameType.push('all')
    }

    return { sortKey, order, gameType, stakes }
  }
}))