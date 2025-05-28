// this file is created from hand-info.web.tsx to extract sensei launcher out
import React, { useState } from 'react'
import { View } from 'react-native'
import { styles } from './sensei-launcher.styles'
import { AppConfig } from '@poker-shots/services'
import { FloatingHelpButton } from '../../../../navigation/app-navigator'
import { useChatbotStore } from '../../../../store/chatbot-store'
import { AskBaaziScreen } from '../../../ask-baazi'

interface SenseiLauncherProps {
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
  isRival?: boolean
}

export const SenseiLauncher: React.FC<SenseiLauncherProps> = (props) => {
  const { route = null, info = null, screenName = '', isRival, screenNameRef } = props
  const { handData, selectedGameType, isRedirectFromBanner = false } = route?.params || info || {}
  const { showChatbot, setShowChatbot } = useChatbotStore()
  const [showChatbot2, setShowChatbot2] = useState(false)

  // 60 is session details header height to offset the launcher and 40 is bottom spacing.
  const helpBtnStyle = { position: 'fixed', bottom: 60 + 40, right: 20, zIndex: 9999 }
  return (
    <View>
      {!showChatbot2 && (
        <View style={helpBtnStyle}>
          <FloatingHelpButton
            marginBottom={0}
            screenName={screenName}
            setShowChatbotHandInfo={setShowChatbot2}
            handInfo={true}
            screenNameRef={screenNameRef}
          />
        </View>
      )}
      {showChatbot2 && (
        <View style={[styles.Chatbot, styles.ChatbotHandInfo]}>
          <AskBaaziScreen
            paramsToPass={{
              hand_id: handData?.hand_id || handData?.handId,
              user_id: AppConfig.userId,
              model_type: 'bedrock',
              is_rival_hand: isRival
            }}
            initialUrl={'/v2/ask-baazi/stream-request'}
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
