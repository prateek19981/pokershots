import React, { useState } from 'react'
import { View, ViewStyle } from 'react-native'
import { styles } from './hand-info.styles'
import { LoaderView, TagsDetailsItem } from '@poker-shots/components'
import { HandInfoNavigator } from '../../navigation/hand-info-navigator'
import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { CHAT_TYPE } from '../ask-baazi/constants'
import { HandInfoDetailsResponse } from '../../types/hand-info-details.type'
import { FloatingHelpButton } from '../../navigation/app-navigator'
import { useChatbotStore } from '../../store/chatbot-store'
import { AskBaaziScreen } from '../ask-baazi'
import { getIsWeb } from '@poker-shots/utils'
interface IHandInfo {
  route?: {
    params: {
      handData?: any
      selectedGameType?: any
      isRedirectFromBanner?: any
    }
  }
  info?: {
    handData?: any
    selectedGameType?: any
    isRedirectFromBanner?: any
  }
  screenName?: string
  senseiHidden?: boolean // hand info is used at sessiondetails where sensie launcher is separate so hiding it from here.
  customContainerStyle?: ViewStyle
}

export const HandInfo: React.FC<IHandInfo> = (props) => {
  const { route = null, info = null, selectedSortCategory, screenName = '', senseiHidden = false, isRival, customContainerStyle = {} } = props
  const { handData, selectedGameType, isRedirectFromBanner = false } = route?.params || info || {}
  const { showChatbot, setShowChatbot } = useChatbotStore()
  const [showChatbot2, setShowChatbot2] = useState(false)

  const fetchHandInfoDetails = async (): Promise<HandInfoDetailsResponse> => {
    const bigBlind = handData?.bigBlind || handData?.big_blind
    const handId = handData?.handId || handData?.hand_id
    if (bigBlind && handId) {
      const result = await Api.getHandInfoDetails({
        hand_id: handId,
        user_id: AppConfig?.userId,
        big_blind: bigBlind
      })
      return result?.msg as HandInfoDetailsResponse
    }
  }

  const { data, isLoading, isError } = useQuery<HandInfoDetailsResponse>({
    queryKey: [`hand-info-details-${handData?.handId || handData?.hand_id}-${selectedSortCategory}`],
    queryFn: fetchHandInfoDetails
  })

  const tagsDetails: Array<TagsDetailsItem> = data?.[0]?.user_tag || []

  if (isLoading) {
    return <LoaderView />
  }

  const askQuery = {
    data: 'analyse hand',
    intent: 'analyze_hand',
    intentParams: {
      hand_id: handData?.handId || handData?.hand_id,
      user_id: AppConfig.userId
    },
    type: CHAT_TYPE.TEXT
  }

  return (
    <View style={[styles.ContainerWeb, isRedirectFromBanner && styles.ContainerWebInBanner, customContainerStyle]}>
      {!senseiHidden && !showChatbot2 && (
        <View style={{ position: 'absolute', bottom: 40, right: 32, zIndex: 9999 }}>
          <FloatingHelpButton marginBottom={0} screenName={screenName} setShowChatbotHandInfo={setShowChatbot2} handInfo={true} />
        </View>
      )}
      <HandInfoNavigator tagsDetails={tagsDetails} handInfoDetails={data?.[0]} screenName={screenName} />
      {!senseiHidden && showChatbot2 && (
        <View style={[styles.Chatbot, styles.ChatbotHandInfo]}>
          <AskBaaziScreen
            paramsToPass={{
              hand_id: handData?.hand_id || handData?.handId,
              user_id: AppConfig.userId,
              model_type: 'bedrock',
              is_rival_hand: isRival
            }}
            initialUrl={'/v1/ask-baazi/stream-request'}
            selectedGameType={selectedGameType}
            setShowChatbot={setShowChatbot}
            handInfo={true}
            setShowChatbotHandInfo={setShowChatbot2}
          />
        </View>
      )}
    </View>
  )
}
