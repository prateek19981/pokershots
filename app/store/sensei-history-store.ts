import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

interface SenseiHistoryState {
  expandHistory: boolean
  setExpandHistory: (value: boolean) => void
  historyItem: any
  setHistoryItem: (value: any) => void
  openDesktopSensei: boolean
  setOpenDesktopSensei: (value: boolean) => void
  showScrollToTopButton: boolean
  setShowScrollToTopButton: (value: boolean) => void
}

export const useSenseiHistoryStore = create<SenseiHistoryState>()(
  immer((set) => ({
    expandHistory: false,
    historyItem: null,
    setHistoryItem: (value: any) =>
      set((state) => {
        state.historyItem = value
      }),
    setExpandHistory: (status: boolean) =>
      set((state) => {
        state.expandHistory = status
      }),
    openDesktopSensei: false,
    setOpenDesktopSensei: (status: boolean) =>
      set((state) => {
        state.openDesktopSensei = status
      }),
    showScrollToTopButton: false,
    setShowScrollToTopButton: (status: boolean) =>
      set((state) => {
        state.showScrollToTopButton = status
      })
  }))
)
