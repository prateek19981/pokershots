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
import { useWebSocket } from '../../components/web-socket-provider/WebSocketProvider.tsx'
import { ScrollView } from 'react-native-gesture-handler'
import { useRef } from 'react'
import axios from 'axios'
interface Props {
  route?: ObjectType
  askQuery?: ObjectType
}

export const TypingEffect = React.memo(({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('')
  console.log('Rendering TypingEffect with:', text)

  useEffect(() => {
    let index = 0
    setDisplayedText('') // Reset text when new prop arrives
    const words = text.split(' ') // Split words

    const interval = setInterval(() => {
      setDisplayedText((prev) => {
        if (index < words.length) {
          return prev + (index === 0 ? '' : ' ') + words[index++]
        }
        clearInterval(interval)
        return prev
      })
    }, 50)

    return () => clearInterval(interval)
  }, [text])

  return <Text>{displayedText}</Text>
})
// create a sample json that is expected and prefill with context value.
export const AskBaaziScreen: React.FC<Props> = ({ route, askQuery }) => {
  const navigation = useNavigation()
  const { messages, handleSend } = useChatComs()
  const {messages: msg, isConnected} = useWebSocket()
  const { renderChat, processUserResponse } = useChatAdapter()
  const { query } = route?.params ?? {}
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  // console.log('prateek', msg)
  const handleStreamRequest = async () => {
    const token = 'eyJhbGciOiJSUzI1NiIsImtpZCI6ImE5ZGRjYTc2YzEyMzMyNmI5ZTJlODJkOGFjNDg0MWU1MzMyMmI3NmEiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoicG9pc2VkU2Nvb3AwNDI0IiwiY3N0X3VpZCI6IjM5NzIxOTUiLCJjc3RfcGFydG5lcl9pZCI6MTAwMDEsImNzdF9zZiI6OCwiY3N0X2F1dGhfdHlwZSI6ImxvZ2luIiwiY3N0X2RfaWQiOiJlYjZmNDUzMWU2MGExOTg3MThiMzQ3YzVlOTVhY2JiYzI2ZjI1ODNjMDQ0Y2FlZWYzYzJjMmNjMDcyZTNkY2EzIiwiY3N0X3VuYW1lIjoicG9pc2VkU2Nvb3AwNDI0IiwiY3N0X2ZuYW1lIjoiU29teWEiLCJjc3RfbG5hbWUiOiJTaW5naCIsImlzcyI6Imh0dHBzOi8vc2VjdXJldG9rZW4uZ29vZ2xlLmNvbS9wb2tlcmJhYXppLTI5ZjZiIiwiYXVkIjoicG9rZXJiYWF6aS0yOWY2YiIsImF1dGhfdGltZSI6MTc0MzM2MDk2MiwidXNlcl9pZCI6IjM5NzIxOTUiLCJzdWIiOiIzOTcyMTk1IiwiaWF0IjoxNzQzMzYwOTYzLCJleHAiOjE3NDMzNjQ1NjMsImVtYWlsIjoic29teWEuc2luZ2hAbW9vbnNoaW5ldGVjaG5vbG9neS5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGhvbmVfbnVtYmVyIjoiKzkxODY2MDY3ODc3MyIsImZpcmViYXNlIjp7ImlkZW50aXRpZXMiOnsiZW1haWwiOlsic29teWEuc2luZ2hAbW9vbnNoaW5ldGVjaG5vbG9neS5jb20iXSwicGhvbmUiOlsiKzkxODY2MDY3ODc3MyJdfSwic2lnbl9pbl9wcm92aWRlciI6ImN1c3RvbSJ9fQ.m3_Se6qgiDLXuRZaDhcGIsYuHZb_FQ_CgeuDkElsyCdjVPyU8P3SHxdqZq3A8a7p51rMhEWDl0d1OGdKLuTQOLsNCc3D-soQbx7q2uXAkGbDg90vrqu5vWH7BHA_sV8IDfgBuLpMl96YTRBxVaS_RbensAaoTvzg2azej5cAycnGOpA3V2fHog_XL7tWBjm_54kGC6C6mKa_B_MG1MiuWHnb0pMrsdmR6pZ1bKODHzIO_FduSsPiO-774w2AATTkZNxa7aw1ODFTb1noiWiK5HwO1crwuBKl1CcgdeCPsH-hgnvarIkrW8T6KxAKI3P4WA0TJlm6Yof__G4YHKXZGw'
    try {
      console.log('Streaming API call initiated', token)
      const userId = '3972195'
      const handId = '24650900135'

      const streamResponse = await axios.get('https://psa.pokerbaazi.com/ps/v1/ask-baazi/stream-request', {
        headers: { Authorization: `Bearer ${token}` },
        params: { user_id: userId, hand_id: handId, model_type: 'bedrock' }
      })

      console.log('Streaming completed', streamResponse)

      // Reset the timeout after a successful API call
      // if (timeoutRef.current) clearTimeout(timeoutRef.current)
      // timeoutRef.current = setTimeout(() => {
      //   console.log('No messages received in 30 seconds, closing connection')
      //   cleanupConnection()
      // }, 30000) // Increased timeout to 30 seconds

    } catch (error) {
      console.error('Error in analysis:', error)
    }
  }

  useEffect(() => {
    handleStreamRequest()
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
    <CustomTouchableOpacity onPress={openFaqScreen}><View style={styles.FaqBackground}><AntDesign name="questioncircleo" style={styles.FaqIcon} size={16} /><Text style={styles.FaqText}>FAQs</Text></View></CustomTouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      {!Device.isWeb && <ScreenHeader title="Ask Baazi" rightComponent={headerRightComponent} />}
      {/* Chat history */}
      {Device.isWeb && <ChatBotHeader />}
      <ScrollView style={{flex:1}}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {/* {msg.map((messageLetter, index) => ( */}
          <TypingEffect text={msg.join(' ')} />
          {/* // <Text style={{fontSize: 16, fontWeight: 'bold', }} key={index}>{messageLetter}</Text> */}
        {/* ))} */}
        </View>
      </ScrollView>
      {/* Chat Input */}
      <View style={styles.InputContainer}><CustomTouchableOpacity activeOpacity={0.5} style={styles.BackButtonContainer} onPress={goBack}><BackIcon /><Text style={styles.BackButtonText}>{TRANSLATIONS.ASK_BAAZI.back_to_menu}</Text></CustomTouchableOpacity><Text style={styles.InfoText}>{TRANSLATIONS.ASK_BAAZI.ask_bazzi_warning}</Text></View></View>
  )
}