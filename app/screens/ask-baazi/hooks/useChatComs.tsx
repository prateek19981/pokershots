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
            Authorization: `Bearer ${'eyJhbGciOiJSUzI1NiIsImtpZCI6IjcxMTE1MjM1YTZjNjE0NTRlZmRlZGM0NWE3N2U0MzUxMzY3ZWViZTAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiSG9sYTQ3IiwiY3N0X3VpZCI6IjQwNDUyNzEiLCJjc3RfcGFydG5lcl9pZCI6MTAwMDEsImNzdF9zZiI6NCwiY3N0X2F1dGhfdHlwZSI6ImxvZ2luIiwiY3N0X2RfaWQiOiI0MTcyOHAxNzM5ODc2MTQxODYzIiwiY3N0X3VuYW1lIjoiSG9sYTQ3IiwiY3N0X2ZuYW1lIjoiUnVwYW5zaHUiLCJjc3RfbG5hbWUiOiJzaGFybWEiLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vcG9rZXJiYWF6aS0yOWY2YiIsImF1ZCI6InBva2VyYmFhemktMjlmNmIiLCJhdXRoX3RpbWUiOjE3Mzk4NzYxNDYsInVzZXJfaWQiOiI0MDQ1MjcxIiwic3ViIjoiNDA0NTI3MSIsImlhdCI6MTc0NDI2ODcxOSwiZXhwIjoxNzQ0MjcyMzE5LCJlbWFpbCI6InJ1cGFuc2h1c2hhcm1heEBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGhvbmVfbnVtYmVyIjoiKzkxOTgxMTg5NjYwMiIsImZpcmViYXNlIjp7ImlkZW50aXRpZXMiOnsiZW1haWwiOlsicnVwYW5zaHVzaGFybWF4QGdtYWlsLmNvbSJdLCJwaG9uZSI6WyIrOTE5ODExODk2NjAyIl19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.Ecp1CQm80sDjyjrDFWzJhT-0KGd98_z2_kOcbAb9LEyyx2c4uHVxW-VGaHH0elBzCpA6WJjLFu5jyTDh67G61WAi-nwbZmpXmX-CuquPGvghYziK_-x3RoLS-J9gb9xNLTnuKCJPPTTLq8MQz0R8Ea1GpmLhd8W83bRyezFIm2s2Rkd1dumLhE3_2yOuWuJ3PaALd22zOcbU_ANpmsRjIMEgL4xdSgNO94VL342JxDqBpHmGRMx-w5Y7AvJ4t3S92LrU6tVcM3MXz6bqatP79tXHNdDGUPrXkgGqihD5Wl7zSqh9P9U4ycWbgR0jSSNEGba6CFX5_VxWfrhm4UrOtw'}`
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