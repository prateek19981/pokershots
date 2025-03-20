import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

export interface ChatbotStore {
  showChatbot: boolean
  setShowChatbot: (value: boolean) => void
}

export const useChatbotStore = create<ChatbotStore>()(
  immer((set) => ({
    showChatbot: false,
    setShowChatbot: (status: boolean) =>
      set((state) => {
        state.showChatbot = status
      })
  }))
)
