import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export interface StatsFilterInterface {
  title: string
  value: number
  key: string
  desc: string
  selected: boolean
}

export const DEFAULT_STATS_FILTER: StatsFilterInterface = {
  title: '7 Days',
  key: '7-days',
  value: 7,
  selected: true,
  desc: ''
}

export const DEFAULT_MINI_GAME_TYPE_STATS_FILTER: StatsFilterInterface = {
  title: 'Holdem',
  key: 'holdem',
  value: 1,
  selected: true,
  desc: ''
}

export const DEFAULT_FANTASY_GROUP_STATS_FILTER: StatsFilterInterface = {
  title: 'Progressive',
  key: 'progressive',
  value: 2,
  selected: true,
  desc: ''
}

export const INITIAL_GAME_STATS_FILTERS: StatsFilterInterface[] = [
  {
    desc: '',
    key: '7-days',
    selected: true,
    title: '7 Days',
    value: 7
  },
  {
    desc: '',
    key: '30-days',
    selected: false,
    title: '30 Days',
    value: 30
  },
  {
    desc: '',
    key: '90-days',
    selected: false,
    title: '90 Days',
    value: 90
  },
  {
    desc: '',
    key: 'lifetime',
    selected: false,
    title: 'Lifetime',
    value: 0
  }
]

export const ofpGameStatsFantasyGroupIdFilters: StatsFilterInterface[] = [
  {
    desc: '',
    key: 'progressive',
    selected: true,
    title: 'Progressive',
    value: 2
  },
  {
    desc: '',
    key: 'ultimate',
    selected: false,
    title: 'Ultimate',
    value: 17
  }
]
export const gameStatsMiniGameTypeFilters: StatsFilterInterface[] = [
  {
    desc: '',
    key: 'holdem',
    selected: true,
    title: 'Holdem',
    value: 1
  },
  {
    desc: '',
    key: '4-plo',
    selected: false,
    title: '4 PLO',
    value: 2
  },
  {
    desc: '',
    key: '5-plo',
    selected: false,
    title: '5 PLO',
    value: 17
  },
  {
    desc: '',
    key: '6-plo',
    selected: false,
    title: '6 PLO',
    value: 20
  },
  {
    desc: '',
    key: 'super-holdem',
    selected: false,
    title: 'Super Holdem',
    value: 21
  }
]

export interface GameStatsFiltersDataInterface {
  filters: StatsFilterInterface[]
  period: number
}

interface GameStatsFiltersStore {
  gameStatsFilters: GameStatsFiltersDataInterface
  miniGameTypeFilters: GameStatsFiltersDataInterface
  fantasyGroupIdFilters: GameStatsFiltersDataInterface

  selectedStatsFilter: StatsFilterInterface
  selectedMiniGameTypeFilter: StatsFilterInterface
  selectedFantasyGroupIdFilter: StatsFilterInterface

  setGameStatsFilters: (filters: GameStatsFiltersDataInterface) => void
  setMiniGameTypeFilters: (filters: GameStatsFiltersDataInterface) => void
  setFantasyGroupIdFilters: (filters: GameStatsFiltersDataInterface) => void

  setSelectedStatsFilter: (filter: StatsFilterInterface) => void
  setSelectedMiniGameTypeFilter: (filter: StatsFilterInterface) => void
  setSelectedFantasyGroupIdFilter: (filter: StatsFilterInterface) => void
}

export const useGameStatsFiltersStore = create<GameStatsFiltersStore>()(
  persist(
    (set) => ({
      gameStatsFilters: { filters: INITIAL_GAME_STATS_FILTERS, period: 7 },
      miniGameTypeFilters: { filters: gameStatsMiniGameTypeFilters, period: 1 },
      fantasyGroupIdFilters: { filters: ofpGameStatsFantasyGroupIdFilters, period: 1 },

      selectedStatsFilter: DEFAULT_STATS_FILTER,
      selectedMiniGameTypeFilter: DEFAULT_MINI_GAME_TYPE_STATS_FILTER,
      selectedFantasyGroupIdFilter: DEFAULT_FANTASY_GROUP_STATS_FILTER,

      setGameStatsFilters: (filters): void => set({ gameStatsFilters: filters }),
      setMiniGameTypeFilters: (filters): void => set({ miniGameTypeFilters: filters }),
      setFantasyGroupIdFilters: (filters): void => set({ fantasyGroupIdFilters: filters }),

      setSelectedStatsFilter: (filter): void => set({ selectedStatsFilter: filter }),
      setSelectedMiniGameTypeFilter: (filter): void => set({ selectedMiniGameTypeFilter: filter }),
      setSelectedFantasyGroupIdFilter: (filter): void => set({ selectedFantasyGroupIdFilter: filter })
    }),
    {
      name: 'game-stats-filters-store',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
)
