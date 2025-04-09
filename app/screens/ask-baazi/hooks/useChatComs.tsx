import { Api, ApiService, AppConfig } from '@poker-shots/services'
import { useCallback, useState } from 'react'
import { CHAT_TYPE, SENDER_TYPE } from '../constants'
import { DATA_RESPONSE } from './tempConstants'
import { createChatData } from '../helpers/askBaazi.helpers'
import axios from 'axios'
import { coreEnv } from '../../../config/env.prod.ts'
import { getIsWeb } from '@poker-shots/utils'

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

  // separate handlesend and state. put state with text input and call handlesend from there.
  const handleSend = async ({apiUrl, selectedItemDetails}) => {
    // api call to get response
    if (apiUrl || (!selectedItemDetails || !selectedItemDetails.answer)) {
      const urlToCall = selectedItemDetails?.next_url || apiUrl
      let apiResponse
      if (apiUrl) {
        apiResponse = DATA_RESPONSE
      } else {
        apiResponse = await axios.get(`${coreEnv.API_BASE_URL}${urlToCall}`, {
          headers: {
            Authorization: `Bearer ${'eyJhbGciOiJSUzI1NiIsImtpZCI6IjcxMTE1MjM1YTZjNjE0NTRlZmRlZGM0NWE3N2U0MzUxMzY3ZWViZTAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiZmxhd2VkUHVzaGVyOTQxIiwiY3N0X3VpZCI6IjUxNDUwMDciLCJjc3RfcGFydG5lcl9pZCI6MTAwMDEsImNzdF9zZiI6NCwiY3N0X2F1dGhfdHlwZSI6ImxvZ2luIiwiY3N0X2RfaWQiOiI2MTUwMThwMTczNzYxNDc3MDg3NSIsImNzdF91bmFtZSI6ImZsYXdlZFB1c2hlcjk0MSIsImNzdF9mbmFtZSI6bnVsbCwiY3N0X2xuYW1lIjpudWxsLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vcG9rZXJiYWF6aS0yOWY2YiIsImF1ZCI6InBva2VyYmFhemktMjlmNmIiLCJhdXRoX3RpbWUiOjE3Mzc2MTQ3NzMsInVzZXJfaWQiOiI1MTQ1MDA3Iiwic3ViIjoiNTE0NTAwNyIsImlhdCI6MTc0NDIwMzQ0MCwiZXhwIjoxNzQ0MjA3MDQwLCJwaG9uZV9udW1iZXIiOiIrOTE4MDEwNTQ0NzE2IiwiZmlyZWJhc2UiOnsiaWRlbnRpdGllcyI6eyJwaG9uZSI6WyIrOTE4MDEwNTQ0NzE2Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.KmCY6okgBuLjhpskCVKYg0SPPZ8r2Lxyv1ta_qfdTexsfpJfLayjQzrTRM8Yc2wg74lXPWT3Hvm4T33ynCJ0mnXTsSjqCqXx56afIUDufkV8QOTSpg4x_tzhzAyAKO8XUe1UkgzR3QvICMvV--k4mMad-69d15SYqmwjKvzPfFPCwGK7uZqmJgDqz33gx3fiyiYe8ohYgRJk-S4PUppyS4VJo-bL0YG1lONPxadbVh4y51J6kUpxsz-djTs96RNtTwUPHxfGCOGvk8sBaL9Xf6BcjxB4OtCrxkRklRo4UpUjjQ91F7DkF4JH0CZc1dFST07yGj4WhDLEY4dGyx8gjg'}`
          },
          params: {
            user_id: AppConfig.userId,
            hand_type: 'cash',
            filter: selectedItemDetails.tag_id
          }
        })
      }
      let selectedProps
      if (selectedItemDetails?.next_url) {
        selectedProps = createChatData(selectedItemDetails?.onSelectionProps, SENDER_TYPE.user)
      }
      const chatMessage = createChatData(apiResponse?.data?.response?.data, SENDER_TYPE.bot)
      const finalMessages = selectedProps ? [selectedProps, {...chatMessage} ] : [chatMessage]
      setMessages((prev) => [...prev, ...finalMessages])
    } else {
      const selectedProps = {...selectedItemDetails.onSelectionProps, sender: SENDER_TYPE.user, type: CHAT_TYPE.TEXT}
      const answerSet = {data: selectedItemDetails.answer[0].data, sender: SENDER_TYPE.bot, type: CHAT_TYPE.TEXT}
      setMessages((prev) => [...prev, selectedProps, answerSet])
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