import {create} from 'zustand'
import { persist } from 'zustand/middleware'

export interface StatsFilterInterface {
  title: string
  value: number
  key: string
  desc: string
  selected: boolean
}

export const DEFAULT_STATS_FILTER: StatsFilterInterface = { title: '7 Days', key: '7-days', value: 7, selected: true, desc: '' }
export const DEFAULT_MINI_GAME_TYPE_STATS_FILTER: StatsFilterInterface = { title: 'Holdem', key: 'holdem', value: 1, selected: true, desc: '' }
export const DEFAULT_FANTASY_GROUP_STATS_FILTER: StatsFilterInterface = {
  title: 'Progressive',
  key: 'progressive',
  value: 2,
  selected: true,
  desc: ''
}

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
      gameStatsFilters: { filters: [], period: 7 },
      miniGameTypeFilters: { filters: [], period: 1 },
      fantasyGroupIdFilters: { filters: [], period: 1 },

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
      name: 'game-stats-filters-store' // Key for persistent storage
    }
  )
)
