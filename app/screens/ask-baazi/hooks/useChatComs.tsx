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
        'eyJhbGciOiJSUzI1NiIsImtpZCI6IjcxMTE1MjM1YTZjNjE0NTRlZmRlZGM0NWE3N2U0MzUxMzY3ZWViZTAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiU2hyZXlhbTk4IiwiY3N0X3VpZCI6IjgwNDQwMiIsImNzdF9wYXJ0bmVyX2lkIjoxMDAwMSwiY3N0X3NmIjo0LCJjc3RfYXV0aF90eXBlIjoibG9naW4iLCJjc3RfZF9pZCI6IjU3NjQwOHAxNzM0NDI0NzI5NDgzIiwiY3N0X3VuYW1lIjoiU2hyZXlhbTk4IiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL3Bva2VyYmFhemktMjlmNmIiLCJhdWQiOiJwb2tlcmJhYXppLTI5ZjZiIiwiYXV0aF90aW1lIjoxNzM0NDI0NzM0LCJ1c2VyX2lkIjoiODA0NDAyIiwic3ViIjoiODA0NDAyIiwiaWF0IjoxNzQ0NDczMTY5LCJleHAiOjE3NDQ0NzY3NjksImVtYWlsIjoidHlhZ2lzaHJpeWFtOTlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6Iis5MTczNzI5MzAwNjQiLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7ImVtYWlsIjpbInR5YWdpc2hyaXlhbTk5QGdtYWlsLmNvbSJdLCJwaG9uZSI6WyIrOTE3MzcyOTMwMDY0Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.BsgJmGkDBaz77RbJahznr4ewSwwuEKs4LK8NkWHq00e-boqzFn1R09_CbowKX6m_GvMR3MtxPrrRSe8z8b-KezeOu_WcNl1B7w0EUV-FePVILJ0kZQGxQ3uB5S6GlBgM6wkKASf_hg70oDOjomHhXDXyRrDha7xBQGlbNQO2z6TpTVn8BJkAL6l9zOom0_eLdT9ndqnFLrU-ooO3Yj435fyCbKTH6n11DVIkzOcwR_w6nPQBeghJYznXJ-YYrGSj7ngbsSIipoDSvnwRT9OGCNZ7d-eLiSNwznlHj4uU23QlDWSwEvEDEB_tn19VD2__1FbXrKZpYhRy6Q9Y1U8wNA',
      initialParamsToPass: initialParamsToPass,
      streamingMessage,
      setStreamingMessages,
      setHandHistoryData,
      setShowChatbotHandHistoryModal
    })
    setMessages((prev) => [...prev, ...messagesToAdd])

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
