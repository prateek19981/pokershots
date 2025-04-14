import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

export interface ChatbotStore {
  showChatbot: boolean
  setShowChatbot: (value: boolean) => void
}

export interface ChatbotHandHistoryModalStore {
  showChatbotHandHistoryModal: boolean
  setShowChatbotHandHistoryModal: (value: boolean) => void
  handHistoryData: any // You can replace `any` with a specific type
  setHandHistoryData: (data: any[]) => void
  selectedTag: string
  setSelectedTag: (tag: string) => void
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

export const useChatbotHandHistoryModalStore = create<ChatbotHandHistoryModalStore>()(
  immer((set) => ({
    showChatbotHandHistoryModal: false,
    setShowChatbotHandHistoryModal: (status: boolean) =>
      set((state) => {
        state.showChatbotHandHistoryModal = status
      }),
    handHistoryData: [],
    setHandHistoryData: (data: any[]) =>
      set((state) => {
        state.handHistoryData = data
      }),
    selectedTag: '',
    setSelectedTag: (tag: string) =>
      set((state) => {
        state.selectedTag = tag
      })
  }))
)
