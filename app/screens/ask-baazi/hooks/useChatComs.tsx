import { useCallback, useState, useRef } from 'react'
import { CHAT_TYPE, SENDER_TYPE } from '../constants'
import { createChatData } from '../helpers/askBaazi.helpers'
import axios from 'axios'
import { getIsWeb } from '@poker-shots/utils'

import {generateMessagesToAdd} from '../helpers/askBaazi.helpers.ts'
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

  const handleSend = async ({apiUrl = '', selectedItemDetails, initialParamsToPass, streamingMessage, setStreamingMessages}) => {

    const messagesToAdd = await generateMessagesToAdd({
      apiUrl,
      selectedItemDetails,
      accessToken: 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjcxMTE1MjM1YTZjNjE0NTRlZmRlZGM0NWE3N2U0MzUxMzY3ZWViZTAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiU2hyZXlhbTk4IiwiY3N0X3VpZCI6IjgwNDQwMiIsImNzdF9wYXJ0bmVyX2lkIjoxMDAwMSwiY3N0X3NmIjo0LCJjc3RfYXV0aF90eXBlIjoibG9naW4iLCJjc3RfZF9pZCI6IjFmMWM0ZmIzOGU4MzcwZWUiLCJjc3RfdW5hbWUiOiJTaHJleWFtOTgiLCJjc3RfZm5hbWUiOiJTaHJpeWFtIiwiY3N0X2xuYW1lIjoiVHlhZ2kiLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vcG9rZXJiYWF6aS0yOWY2YiIsImF1ZCI6InBva2VyYmFhemktMjlmNmIiLCJhdXRoX3RpbWUiOjE3NDQyMDE2MjQsInVzZXJfaWQiOiI4MDQ0MDIiLCJzdWIiOiI4MDQ0MDIiLCJpYXQiOjE3NDQzOTk3OTEsImV4cCI6MTc0NDQwMzM5MSwiZW1haWwiOiJ0eWFnaXNocml5YW05OUBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGhvbmVfbnVtYmVyIjoiKzkxNzM3MjkzMDA2NCIsImZpcmViYXNlIjp7ImlkZW50aXRpZXMiOnsiZW1haWwiOlsidHlhZ2lzaHJpeWFtOTlAZ21haWwuY29tIl0sInBob25lIjpbIis5MTczNzI5MzAwNjQiXX0sInNpZ25faW5fcHJvdmlkZXIiOiJjdXN0b20ifX0.N05evBEGTk4SF6m63CN2b-BC0OfZvmWRS0KT-_EJeQXYL9jPCzOkfqKGka9yvtxxbBuZoGQfYRdrJDhzy2YP_USV25xDyuywDcgdHGUrnIKzE4x0oZvTsmawt3W815zMx_rZt8Mvn3IV5kMp1MAyWgTEVqOfTav3R7IIlALbOmI9ghWwDSuZ9QcVpIqL6_twMSAGgGRL0hp2fbpLEjZO6oWkMq5Lllz0hRA7pH8pWn9ss7oQNQH0gO75QJnN0rtWc8dtWS2SFi_GvcCpYbOaoSJfztQbK28LSGRBOobEqUk731jT8r3OGonFq0iFrqIRX7EazAw_IttZgLerSkVgNg',
      initialParamsToPass: initialParamsToPass,
      streamingMessage,
      setStreamingMessages
    })
    setMessages(prev => [...prev, ...messagesToAdd])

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