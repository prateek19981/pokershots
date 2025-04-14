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
    setShowChatbotHandHistoryModal
  }) => {
    const messagesToAdd = await generateMessagesToAdd({
      apiUrl,
      selectedItemDetails,
      accessToken:
        'eyJhbGciOiJSUzI1NiIsImtpZCI6IjcxMTE1MjM1YTZjNjE0NTRlZmRlZGM0NWE3N2U0MzUxMzY3ZWViZTAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiU2hyZXlhbTk4IiwiY3N0X3VpZCI6IjgwNDQwMiIsImNzdF9wYXJ0bmVyX2lkIjoxMDAwMSwiY3N0X3NmIjo0LCJjc3RfYXV0aF90eXBlIjoibG9naW4iLCJjc3RfZF9pZCI6IjU3NjQwOHAxNzM0NDI0NzI5NDgzIiwiY3N0X3VuYW1lIjoiU2hyZXlhbTk4IiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL3Bva2VyYmFhemktMjlmNmIiLCJhdWQiOiJwb2tlcmJhYXppLTI5ZjZiIiwiYXV0aF90aW1lIjoxNzM0NDI0NzM0LCJ1c2VyX2lkIjoiODA0NDAyIiwic3ViIjoiODA0NDAyIiwiaWF0IjoxNzQ0NTg1OTY2LCJleHAiOjE3NDQ1ODk1NjYsImVtYWlsIjoidHlhZ2lzaHJpeWFtOTlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6Iis5MTczNzI5MzAwNjQiLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7ImVtYWlsIjpbInR5YWdpc2hyaXlhbTk5QGdtYWlsLmNvbSJdLCJwaG9uZSI6WyIrOTE3MzcyOTMwMDY0Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.Gh4hO4Baqjb48csI6TqmN9a4Js8PqTth_-O_VBf9wM0jNKMKjUVQ73i_C6tvNTxY_HEMLSkgtKsm4GDnpHrgqRcsMXXlX05-Gv0-d1ratG0mK3dcvu5kvACKnfDrA4fM7i6Z0MdPPdKy2TSnsv15L-ejm9hf8r6DvFtiu6Ek4Aq1XBswNjV3IjfCOqU1C7MWiXLeNFb-vEHiCeU6hZYjdsq7sGc_iYKdC4xt4iR3eV3rzURQ_GztYlDRH-B5G7tQ-JzW971trtwZT03ylJAHjqDIA5gi3yi4jXRCUf-PchrtqlbGzOt_V3I0Ca74qwMhQC3UQ6qMKtvzzxcPXn5lFQ',
      initialParamsToPass: initialParamsToPass,
      streamingMessage,
      setStreamingMessages,
      setHandHistoryData,
      setSelectedTag,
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
