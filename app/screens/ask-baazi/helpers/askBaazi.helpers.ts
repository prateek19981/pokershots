import axios from 'axios'
import { SENDER_TYPE, CHAT_TYPE } from '../constants'
import { AppConfig } from '@poker-shots/services'
import { coreEnv } from '../../../config/env.prod.ts'

const DEFAULT_API_PARAMS = {
  user_id: AppConfig.userId,
  hand_type: 'cash'
}

const getChatDataSource =  (shouldUseParentData, selectedItemDetails, data) => {
  if (shouldUseParentData) {
    return selectedItemDetails
  } else if (data?.records?.length > 0) {
    return data.records
  } else if (data?.data) {
    return data.data
  } else {
    return  []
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

const getUpdatedParams = selectedItemDetails => selectedItemDetails?.onSelectionProps?.params ? {...selectedItemDetails?.onSelectionProps?.params, ...DEFAULT_API_PARAMS} : DEFAULT_API_PARAMS

export const generateMessagesToAdd = async ({
  apiUrl = '',
  selectedItemDetails,
  accessToken
}: {
  apiUrl?: string
  selectedItemDetails: any
  userId: string
  accessToken: string
}): Promise<any[]> => {
  if (apiUrl || (!selectedItemDetails || !selectedItemDetails.answer)) {
    const urlToCall = apiUrl || selectedItemDetails?.onSelectionProps?.next_url
    const params = getUpdatedParams(selectedItemDetails)
    const { data: apiResponse } = await axios.get(`${coreEnv.API_BASE_URL}${urlToCall}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`
      },
      params: params
    })

    const selectedProps = selectedItemDetails?.onSelectionProps?.next_url
      ? createChatData(selectedItemDetails?.onSelectionProps, SENDER_TYPE.user, selectedItemDetails)
      : null

    const chatMessage = createChatData(apiResponse?.response?.data, SENDER_TYPE.bot)

    return selectedProps ? [selectedProps, { ...chatMessage }] : [chatMessage]
  } else {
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
    return [selectedProps, answerSet]
  }
}