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
    setShowChatbotHandHistoryModal
  }) => {
    const messagesToAdd = await generateMessagesToAdd({
      apiUrl,
      selectedItemDetails,
      accessToken:
        'eyJhbGciOiJSUzI1NiIsImtpZCI6IjcxMTE1MjM1YTZjNjE0NTRlZmRlZGM0NWE3N2U0MzUxMzY3ZWViZTAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiZmxhd2VkUHVzaGVyOTQxIiwiY3N0X3VpZCI6IjUxNDUwMDciLCJjc3RfcGFydG5lcl9pZCI6MTAwMDEsImNzdF9zZiI6NCwiY3N0X2F1dGhfdHlwZSI6ImxvZ2luIiwiY3N0X2RfaWQiOiJlYjZmNDUzMWU2MGExOTg3MThiMzQ3YzVlOTVhY2JiYzI2ZjI1ODNjMDQ0Y2FlZWYzYzJjMmNjMDcyZTNkY2EzIiwiY3N0X3VuYW1lIjoiZmxhd2VkUHVzaGVyOTQxIiwiY3N0X2ZuYW1lIjoiTmFiaGRlZXAiLCJjc3RfbG5hbWUiOiIiLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vcG9rZXJiYWF6aS0yOWY2YiIsImF1ZCI6InBva2VyYmFhemktMjlmNmIiLCJhdXRoX3RpbWUiOjE3NDQ1NDk3MTQsInVzZXJfaWQiOiI1MTQ1MDA3Iiwic3ViIjoiNTE0NTAwNyIsImlhdCI6MTc0NDU0OTcxNSwiZXhwIjoxNzQ0NTUzMzE1LCJwaG9uZV9udW1iZXIiOiIrOTE4MDEwNTQ0NzE2IiwiZmlyZWJhc2UiOnsiaWRlbnRpdGllcyI6eyJwaG9uZSI6WyIrOTE4MDEwNTQ0NzE2Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.FhqtWLrvMLAK91fKaZxz00DCvsbI31h8eALYZrl4nAA6nl4uxGwa5mhZ63_MLfUBXOc9X_GTfI_sBlOi_D78d9BOVRE5ohprNasHywQoO48NB8T_mLeH9hYQTPz6nHEuEROhMlzXMQqleLt3U7tfENPF1PEPR-pWN_H9zGcOqpovGwHZXH5x4oA5JfZpu9RHxdhFoqsyAKzn-nbuJnFlbqMqeF0zw2h1uuxFgcNy6kiQB3laFqbKmsGP93hOUcgW0If8Zp1PIKBvTLRgepnvfZh_j3xOCudFbMXgXoANM9G69djeedLhRcUTLXexpZuvXa9rH_9zsUsRuZGFJ6O5Ng',
      initialParamsToPass: initialParamsToPass,
      streamingMessage,
      setStreamingMessages,
      setHandHistoryData,
      setShowChatbotHandHistoryModal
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
