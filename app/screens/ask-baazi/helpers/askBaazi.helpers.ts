import axios from 'axios'
import { SENDER_TYPE, CHAT_TYPE } from '../constants'
import { ApiService, AppConfig } from '@poker-shots/services'
import { coreEnv } from '../../../config/env.prod.ts'
import { useChatbotHandHistoryModalStore } from '../../../store/chatbot-store.ts'
import { config } from '@poker-shots/config'
import { useSenseiHistoryStore } from '../../../store/sensei-history-store.ts'

const getChatDataSource = (shouldUseParentData, selectedItemDetails, data) => {
  if (shouldUseParentData) {
    return selectedItemDetails
  } else if (data?.records?.length > 0) {
    return data.records
  } else if (data?.data) {
    return data.data
  } else {
    return []
  }
}

export const createChatData = (data = {}, sender, selectedItemDetails) => {
  const shouldUseParentData = data?.use_parent_data
  const chatDataSource = getChatDataSource(shouldUseParentData, selectedItemDetails, data)
  const chatData = {
    data: chatDataSource,
    sender: sender,
    type: data.display_type,
    title: data.title || data.question,
    ...data
  }

  return chatData
}

const getUpdatedParams = (selectedItemDetails, initialParamsToPass = {}, selectedGameType) => {
  const DEFAULT_API_PARAMS = {
    user_id: AppConfig.userId,
    hand_type: 'cash'
  }
  if (selectedItemDetails?.onSelectionProps?.params) {
    return { game_type: selectedGameType, ...selectedItemDetails?.onSelectionProps?.params, ...DEFAULT_API_PARAMS, ...initialParamsToPass }
  } else {
    return { game_type: selectedGameType, ...DEFAULT_API_PARAMS, ...initialParamsToPass }
  }
}

export const generateMessagesToAdd = async ({
  apiUrl = '',
  selectedItemDetails,
  accessToken,
  initialParamsToPass,
  streamingMessage,
  setStreamingMessage,
  setHandHistoryData,
  setSelectedTag,
  setShowChatbotHandHistoryModal,
  selectedGameType
}: {
  apiUrl?: string
  selectedItemDetails: any
  userId: string
  accessToken: string
}): Promise<any[]> => {
  if (apiUrl || !selectedItemDetails || !selectedItemDetails.answer) {
    const urlToCall = apiUrl || selectedItemDetails?.onSelectionProps?.next_url
    const params =
      urlToCall === '/v1/ask-baazi/chat-request'
        ? initialParamsToPass
        : getUpdatedParams(selectedItemDetails, initialParamsToPass, selectedGameType)

    const { data: apiResponse } =
      urlToCall === '/v1/ask-baazi/chat-request'
        ? await axios.post(
            `${urlToCall}`,
            {
              message: initialParamsToPass.message,
              user_id: initialParamsToPass.user_id
            },
            {
              headers: {
                Authorization: `Bearer ${accessToken}`
              },
              baseURL: config.API_BASE_URL
            }
          )
        : await axios.get(`${coreEnv.API_BASE_URL}${urlToCall}`, {
            headers: {
              Authorization: `Bearer ${accessToken}`
            },
            params: params
          })

    let streamedDataMessage
    if (streamingMessage && streamingMessage.length > 0) {
      streamedDataMessage = { data: streamingMessage.join(''), sender: SENDER_TYPE.bot, type: CHAT_TYPE.MARK_DOWN_TEXT }
    }

    const selectedProps =
      selectedItemDetails?.onSelectionProps?.next_url || urlToCall === '/v1/ask-baazi/chat-request'
        ? createChatData(selectedItemDetails?.onSelectionProps, SENDER_TYPE.user, selectedItemDetails)
        : null

    if (apiResponse?.response?.data?.next_url === '/v2/sensei/analyze-tag-hands') {
      const nextProps = apiResponse?.response?.data?.records?.map((record) => record)
      setHandHistoryData(nextProps)
    }

    if (urlToCall === '/v2/sensei/analyze-tag-hands') {
      setSelectedTag(apiResponse?.response?.data?.title)
      setShowChatbotHandHistoryModal(true)
      if (selectedProps) {
        if (streamedDataMessage) {
          return [streamedDataMessage, selectedProps]
        }
        return [selectedProps]
      }
      return []
    }

    let chatMessage
    if (apiResponse?.response?.data?.[0]?.message !== 'Streaming completed') {
      chatMessage = createChatData(apiResponse?.response?.data, SENDER_TYPE.bot)
    }

    if (streamedDataMessage) {
      return [streamedDataMessage, selectedProps, { ...chatMessage }]
    }
    return selectedProps ? [selectedProps, { ...chatMessage }] : [chatMessage]
  } else {
    let streamedDataMessage
    if (streamingMessage && streamingMessage.length > 0) {
      streamedDataMessage = { data: streamingMessage.join(''), sender: SENDER_TYPE.bot, type: CHAT_TYPE.MARK_DOWN_TEXT }
    }

    const selectedProps = {
      ...selectedItemDetails.onSelectionProps,
      sender: SENDER_TYPE.user,
      type: CHAT_TYPE.TEXT
    }
    const answerSet = {
      data: selectedItemDetails.answer[0].data,
      sender: SENDER_TYPE.bot,
      type: CHAT_TYPE.TEXT
    }
    if (streamedDataMessage) {
      return [streamedDataMessage, selectedProps, answerSet]
    }
    return [selectedProps, answerSet]
  }
}
