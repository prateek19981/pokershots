import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, Text, View } from 'react-native'
import { useChatAdapter } from './hooks/useChatAdapter.tsx'
import { useChatComs } from './hooks/useChatComs.tsx'
import { CustomTouchableOpacity, ScreenHeader, ChatBotHeader } from '@poker-shots/components'
import { AntDesign } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '@poker-shots/constants'
import { styles } from './ask-baazi.style.tsx'
import BackIcon from '../../assets/svgs/back-icon.svg.tsx'
import { TRANSLATIONS } from '../../constants/Translations.ts'
import { Device } from '@poker-shots/utils'
import { useWebSocket } from '../../components/web-socket-provider/useWebSocket.tsx'
import { ScrollView } from 'react-native-gesture-handler'
import { useRef } from 'react'
import axios from 'axios'
import { API_TOKEN } from '../../config/token.ts'
import { coreEnv } from '../../config/env.prod.ts'
import { API_PATH } from '@poker-shots/constants'
import { getIsWeb } from '@poker-shots/utils'
import { ApiService } from '@baazi-games/js-api-services'
interface Props {
  route?: ObjectType
  askQuery?: ObjectType
}

export const AskBaaziScreen: React.FC<Props> = ({ route, askQuery }) => {
  const navigation = useNavigation()
  const { messages, handleSend } = useChatComs()
  const { renderChat } = useChatAdapter()
  console.log({ askQuery })
  const { query } = route?.params ?? {}
  const { user_id } = getIsWeb() ? askQuery?.intentParams : query.intentParams
  const { hand_id } = getIsWeb() ? askQuery?.intentParams : query.intentParams
  const { messages: msg, isConnected, setMessages, isLoadingMessages } = useWebSocket(user_id)
  const scrollViewRef = useRef(null)
  const token = getIsWeb() ? localStorage.getItem('authToken') : ApiService.getInstance().getAuthToken().split(' ')[1]

  const handleStreamRequest = async () => {
    try {
      console.log('Streaming API call initiated', `${coreEnv.API_BASE_URL}${API_PATH.GET_STREAM_DATA}`)
      const streamResponse = await axios.get(`${coreEnv.API_BASE_URL}${API_PATH.GET_STREAM_DATA}`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { user_id, hand_id, model_type: 'bedrock' }
      })

      console.log('Streaming completed', streamResponse)
    } catch (error) {
      console.error('Error in analysis:', error)
    }
  }

  useEffect(() => {
    handleStreamRequest()

    return () => {
      setMessages([])
    }
  }, [])

  // Load chat history on component mount
  useEffect(() => {
    handleSend(query || askQuery)
  }, [query, askQuery])

  const openFaqScreen = useCallback(() => {
    navigation.navigate(ScreensMap.FAQScreen.name)
  }, [])

  const goBack = useCallback(() => {
    navigation.goBack()
  }, [])

  const headerRightComponent = (
    <CustomTouchableOpacity onPress={openFaqScreen}>
      <View style={styles.FaqBackground}>
        <AntDesign name="questioncircleo" style={styles.FaqIcon} size={16} />
        <Text style={styles.FaqText}>FAQs</Text>
      </View>
    </CustomTouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      {!Device.isWeb && <ScreenHeader title="Sensei" rightComponent={headerRightComponent} />}
      {/* Chat history */}
      {Device.isWeb && <ChatBotHeader />}
      <ScrollView
        style={{ flex: 1 }}
        ref={scrollViewRef}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {renderChat({ type: 'TEXT', data: msg.join(''), sender: 'test' })}
      </ScrollView>
      {/* Chat Input */}
      <View style={styles.InputContainer}>
        <CustomTouchableOpacity activeOpacity={0.5} style={styles.BackButtonContainer} onPress={goBack}>
          <BackIcon />
          <Text style={styles.BackButtonText}>{TRANSLATIONS.ASK_BAAZI.back_to_menu}</Text>
        </CustomTouchableOpacity>
        <Text style={styles.InfoText}>{TRANSLATIONS.ASK_BAAZI.ask_bazzi_warning}</Text>
      </View>
    </View>
  )
}
