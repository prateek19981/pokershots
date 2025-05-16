import { useState, useCallback } from 'react'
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

export const useFilterSortingStore = () => {
  const [state, setState] = useState({ ...defaultFilterValues })

  const showFilters = useCallback(() => {
    setState((prev) => ({ ...prev, isVisible: true }))
  }, [])

  const hideFilters = useCallback(() => {
    setState((prev) => ({ ...prev, isVisible: false }))
  }, [])

  const stakeCounter = useCallback(() => {
    const { stakeLow, stakeMid, stakeHigh } = state
    return [stakeLow, stakeMid, stakeHigh].filter(Boolean).length
  }, [state])

  const formatCounter = useCallback(() => {
    const { gameTypeTexas, gameTypeSixPlo, gameTypeFivePlo, gameTypeFourPlo, gameTypeSuperHoldem } = state
    return [gameTypeTexas, gameTypeSixPlo, gameTypeFivePlo, gameTypeFourPlo, gameTypeSuperHoldem].filter(Boolean).length
  }, [state])

  const sortCounter = useCallback(() => {
    const isSortByChanged = JSON.stringify(defaultFilterValues.sortBy) !== JSON.stringify(state.sortBy)
    return isSortByChanged ? 1 : 0
  }, [state.sortBy])

  const numberOfFilters = useCallback(() => stakeCounter() + formatCounter() + sortCounter(), [stakeCounter, formatCounter, sortCounter])

  const resetFilter = useCallback(() => {
    setState({ ...defaultFilterValues })
  }, [])

  const applyFilter = useCallback((filterData: { [key: string]: any }) => {
    setState((prev) => ({ ...prev, ...filterData, isVisible: false }))
  }, [])

  const getRequestParams = useCallback(
    (isTournament: boolean) => {
      const stakes: string[] = []
      let sortKey = ''
      let order = ''

      const timeKey = isTournament ? 'tournament_start_time' : 'session_start_time'
      const prizeKey = isTournament ? 'amount_won' : 'win_amount'

      if (state.stakeLow) isTournament ? stakes.push('Low') : stakes.push('1BB', '2BB', '5BB', '10BB', '25BB')
      if (state.stakeMid) isTournament ? stakes.push('Mid') : stakes.push('50BB', '100BB', '200BB')
      if (state.stakeHigh) isTournament ? stakes.push('High') : stakes.push('250BB', '500BB', '1000BB', '2000BB')
      if (stakes.length === 0) stakes.push('all')

      switch (state.sortBy) {
        case SortByEnum.TIME_DESCENDING:
          sortKey = timeKey
          order = 'desc'
          break
        case SortByEnum.TIME_ASCENDING:
          sortKey = timeKey
          order = 'asc'
          break
        case SortByEnum.PRIZE_HIGH_TO_LOW:
          sortKey = prizeKey
          order = 'desc'
          break
        case SortByEnum.PRIZE_LOW_TO_HIGH:
          sortKey = prizeKey
          order = 'asc'
          break
      }

      const gameType: string[] = []
      if (state.gameTypeTexas) gameType.push('1')
      if (state.gameTypeSuperHoldem) gameType.push('21')
      if (state.gameTypeFourPlo) gameType.push('2')
      if (state.gameTypeFivePlo) gameType.push('17')
      if (state.gameTypeSixPlo) gameType.push('20')
      if (gameType.length === 0) gameType.push('all')

      return { sortKey, order, gameType, stakes }
    },
    [state]
  )

  return {
    ...state,
    showFilters,
    hideFilters,
    resetFilter,
    applyFilter,
    numberOfFilters,
    stakeCounter,
    formatCounter,
    sortCounter,
    getRequestParams
  }
}
