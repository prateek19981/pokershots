import { useCallback, useState } from 'react'
import { CHAT_TYPE, SENDER_TYPE } from '../constants'
import { createChatData } from '../helpers/askBaazi.helpers'
import axios from 'axios'
import { getIsWeb } from '@poker-shots/utils'
import {generateMessagesToAdd} from '../helpers/askBaazi.helpers.ts'

type Message = {
  data?: any
  sender?: SENDER_TYPE // Add sender type for identifying who sent the message
  type: CHAT_TYPE
  intent?: string
  intentParams?: ObjectType
}

// handles processing of chat before and after sending / receiving from seerver
export const useChatComs = ({askQuery, query}) => {
  const [messages, setMessages] = useState<Message[]>([])
  // const { user_id, hand_id } = getIsWeb() ? askQuery?.intentParams : query?.intentParams || {}
  // const token = getIsWeb() ? localStorage.getItem('authToken') : ApiService.getInstance().getAuthToken().split('  ')[1]
  // const [input, setInput] = useState<string>('')

  const handleSend = async ({apiUrl = '', selectedItemDetails}) => {

    const messagesToAdd = await generateMessagesToAdd({
      apiUrl,
      selectedItemDetails,
      accessToken: 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjcxMTE1MjM1YTZjNjE0NTRlZmRlZGM0NWE3N2U0MzUxMzY3ZWViZTAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiZmxhd2VkUHVzaGVyOTQxIiwiY3N0X3VpZCI6IjUxNDUwMDciLCJjc3RfcGFydG5lcl9pZCI6MTAwMDEsImNzdF9zZiI6NCwiY3N0X2F1dGhfdHlwZSI6ImxvZ2luIiwiY3N0X2RfaWQiOiI2MTUwMThwMTczNzYxNDc3MDg3NSIsImNzdF91bmFtZSI6ImZsYXdlZFB1c2hlcjk0MSIsImNzdF9mbmFtZSI6bnVsbCwiY3N0X2xuYW1lIjpudWxsLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vcG9rZXJiYWF6aS0yOWY2YiIsImF1ZCI6InBva2VyYmFhemktMjlmNmIiLCJhdXRoX3RpbWUiOjE3Mzc2MTQ3NzMsInVzZXJfaWQiOiI1MTQ1MDA3Iiwic3ViIjoiNTE0NTAwNyIsImlhdCI6MTc0NDI4ODc4MSwiZXhwIjoxNzQ0MjkyMzgxLCJwaG9uZV9udW1iZXIiOiIrOTE4MDEwNTQ0NzE2IiwiZmlyZWJhc2UiOnsiaWRlbnRpdGllcyI6eyJwaG9uZSI6WyIrOTE4MDEwNTQ0NzE2Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.NTqreNnPm8IHI_hUJd25VfqRzeSq0soklTd7TE_c36RMmZjDBDcjQY-MIqr24fGxpwwGcVoLbv-yNilsbjLz6dHwtsbJkXymprk74hPZQVfluM3M257tmIay94WG8rW2_CuHIhl2dqfLQpyzGWA331FCWBthTI4cT6X9QK_8qLbKtOKwtBdCoS2h2U1WUr8oJGvMgueh54UuiWX3pzbfSDX8nCTSYyjvTb0D5dEQgFBPNJJKLx0gbcZLgVawcNct0Qunso6yIFgFVCZrZJi74p-F9rdgbhPVYlT6iaNNG3TWHbo-3x8XN-mkUU2Ju18SqiwLE0tnKEA5m6X6kJMaRg'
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