import { useCallback, useState } from 'react'
import { CHAT_TYPE, SENDER_TYPE } from '../constants'
import { getToken } from '@poker-shots/utils'

import { generateMessagesToAdd } from '../helpers/askBaazi.helpers.ts'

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
  const token =
    'eyJhbGciOiJSUzI1NiIsImtpZCI6IjJiN2JhZmIyZjEwY2FlMmIxZjA3ZjM4MTZjNTQyMmJlY2NhNWMyMjMiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiU2hyZXlhbTk4IiwiY3N0X3VpZCI6IjgwNDQwMiIsImNzdF9wYXJ0bmVyX2lkIjoxMDAwMSwiY3N0X3NmIjo0LCJjc3RfYXV0aF90eXBlIjoibG9naW4iLCJjc3RfZF9pZCI6IjU3NjQwOHAxNzM0NDI0NzI5NDgzIiwiY3N0X3VuYW1lIjoiU2hyZXlhbTk4IiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL3Bva2VyYmFhemktMjlmNmIiLCJhdWQiOiJwb2tlcmJhYXppLTI5ZjZiIiwiYXV0aF90aW1lIjoxNzM0NDI0NzM0LCJ1c2VyX2lkIjoiODA0NDAyIiwic3ViIjoiODA0NDAyIiwiaWF0IjoxNzU0OTQ4OTk4LCJleHAiOjE3NTQ5NTI1OTgsImVtYWlsIjoidHlhZ2lzaHJpeWFtOTlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6Iis5MTczNzI5MzAwNjQiLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7ImVtYWlsIjpbInR5YWdpc2hyaXlhbTk5QGdtYWlsLmNvbSJdLCJwaG9uZSI6WyIrOTE3MzcyOTMwMDY0Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.BInluGj6sGvR20DkvYDTGIseJ7DrMLiL-ExzlMQXsEgUgDwvCh9UgT-jFcYn9w6WRaJXicim89zoIF2NV3BUg_HdYMDFHY26q4Z3i903WWbD4GYNrvvfhmJ0ZYRR3pO4VKh-XIOWnOs_3ko_gs1QXctns705Hil9OAbfP_DSCu2OgHFv6I5CCrHr7Gk7sXqXyFaeyBiyzldlnJFtSjYdGcPlaHZNGcSO0i3u5xmaRTBiSYokJ1E8mvUzhBe1vzbGsRWe6Ka6RNxXTRJ-rN83W9XdQCOahu45oz9cHXJ8WL5tz6ULE9jdelRKLQDc9ArF-uqBB143XLilLIRbg8isAQ'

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

    if (streamingMessage?.length > 0) {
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
