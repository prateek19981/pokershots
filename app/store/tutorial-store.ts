import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

interface TutorialState {
  showTutorial: boolean
  setShowTutorial: (value: boolean) => void
}

export const useTutorialStore = create<TutorialState>()(
  persist(
    (set) => ({
      showTutorial: true,
      setShowTutorial: (value) => set({ showTutorial: value })
    }),
    {
      name: 'tutorial-storage',
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
)
