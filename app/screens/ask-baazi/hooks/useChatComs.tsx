import { useCallback, useState, useRef } from 'react'
import { CHAT_TYPE, SENDER_TYPE } from '../constants'
import { createChatData } from '../helpers/askBaazi.helpers'
import axios from 'axios'
import { getIsWeb } from '@poker-shots/utils'

import { generateMessagesToAdd } from '../helpers/askBaazi.helpers.ts'
import { ApiService } from '@baazi-games/js-api-services'

type Message = {
  data?: any
  sender?: SENDER_TYPE // Add sender type for identifying who sent the message
  type: CHAT_TYPE
  intent?: string
  intentParams?: ObjectType
}

// handles processing of chat before and after sending / receiving from seerver
export const useChatComs = () => {
  const [messages, setMessages] = useState<Message[]>([])

  const token = getIsWeb() ? localStorage.getItem('authToken') : ApiService.getInstance().getAuthToken().split(' ')[1]

  const handleSend = async ({
    apiUrl = '',
    selectedItemDetails,
    initialParamsToPass,
    streamingMessage,
    setStreamingMessages,
    setHandHistoryData,
    setSelectedTag,
    setShowChatbotHandHistoryModal,
    selectedGameType
  }) => {
    const messagesToAdd = await generateMessagesToAdd({
      apiUrl,
      selectedItemDetails,
      accessToken: token,
      initialParamsToPass: initialParamsToPass,
      streamingMessage,
      setStreamingMessages,
      setHandHistoryData,
      setSelectedTag,
      setShowChatbotHandHistoryModal,
      selectedGameType
    })
    setMessages((prev) => [...prev, ...messagesToAdd])

    if (streamingMessage && streamingMessage.length > 0) {
      setStreamingMessages([])
    }

    // Send the message to the backend
    // try {

    //   const response = await Api.getAskBaaziChatResponse({
    //     intent: data.intent,
    //     data: data.intentParams
    //   })
    //   const message = response?.msg ?? ''

    //   setMessages((prev) => {
    //     const temp = prev.slice(0, -1)
    //     return ([...temp, {
    //       'data': message,
    //       'sender': SENDER_TYPE.bot,
    //       'type': CHAT_TYPE.TEXT
    //     }])
    //   })

    // } catch (error) {
    //   const newMessage = {
    //     'data': 'unable to process request',
    //     'sender': SENDER_TYPE.bot,
    //     'type': CHAT_TYPE.TEXT

    //   }
    //   setMessages((prev) => [...prev, newMessage])
    // }

    // setInput('')
  }

  const loadMessages = useCallback(async () => {
    try {
      // make api call to load from chat history
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }, [])

  return {
    handleSend,
    messages,
    loadMessages

    // input,
    // setInput
  }
}
