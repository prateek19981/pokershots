import { SearchListingProps } from '@poker-shots/utils'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface SearchState {
  searchResults: SearchListingProps[]
  offset: number
  limit: number
  hasMore: boolean
  setResults: (data: SearchListingProps[]) => void
  appendResults: (data: SearchListingProps[]) => void
  incrementOffset: () => void
  resetPagination: () => void
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      searchResults: [],
      offset: 0,
      limit: 20,
      hasMore: true,

      setResults: (data): void => set(() => ({ searchResults: data })),
      appendResults: (data): void  =>
        set((state) => ({
          searchResults: [...state.searchResults, ...data]
        })),
      incrementOffset: (): void =>
        set((state) => ({ offset: state.offset + state.limit })),
      resetPagination: (): void =>
        set(() => ({ offset: 0, searchResults: [], hasMore: true }))
    }),
    { name: 'search-store',
      storage: createJSONStorage(() => AsyncStorage)
    }

  )
)