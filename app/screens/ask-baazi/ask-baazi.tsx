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
import AnimatedCursor from 'react-animated-cursor'
import Markdown from 'react-native-markdown-display'
import { API_TOKEN } from '../../config/token.ts'
import { coreEnv } from '../../config/env.prod.ts'
import { API_PATH } from '@poker-shots/constants'
import { getIsWeb } from '@poker-shots/utils'
interface Props {
  route?: ObjectType
  askQuery?: ObjectType
}

// export const TypingEffect = React.memo(({ text }: { text: string }) => {
//   const { renderChat, processUserResponse } = useChatAdapter()
//   const [displayedText, setDisplayedText] = useState('')
//   const [showCursor, setShowCursor] = useState(true)

//   console.log('Rendering TypingEffect with:', text)

//   useEffect(() => {
//     let index = 0
//     setDisplayedText('') // Reset text when new prop arrives
//     const words = text.split(' ') // Split words

//     const interval = setInterval(() => {
//       setDisplayedText((prev) => {
//         if (index < words.length) {
//           return prev + (index === 0 ? '' : ' ') + words[index++]
//         }
//         clearInterval(interval)
//         return prev
//       })
//     }, 0)

//     return () => clearInterval(interval)
//   }, [text])

//   useEffect(() => {
//     const cursorInterval = setInterval(() => {
//       setShowCursor((prev) => !prev)
//     }, 50)

//     return () => clearInterval(cursorInterval)
//   }, [])

//   return renderChat({type: 'TEXT', data: displayedText, sender: 'test'})
// })
// create a sample json that is expected and prefill with context value.
export const AskBaaziScreen: React.FC<Props> = ({ route, askQuery }) => {
  const navigation = useNavigation()
  const { messages, handleSend } = useChatComs()
  const {messages: msg, setMessages, isLoading, isConnected } = useWebSocket()
  const { renderChat, processUserResponse } = useChatAdapter()
  console.log({ askQuery })
  const { query } = route?.params ?? {}
  const { user_id } = getIsWeb() ? askQuery?.intentParams : query.intentParams
  const { hand_id } = getIsWeb() ? askQuery?.intentParams : query.intentParams
  console.log({ user_id })
  console.log({ hand_id })
  const scrollViewRef = useRef(null)
  const [showCursor, setShowCursor] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  console.log('prateek', msg)
  const token = getIsWeb() ? (localStorage.getItem('authToken') || API_TOKEN) : API_TOKEN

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

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 50)

    return () => clearInterval(cursorInterval)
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
        {renderChat({type: 'TEXT', data: msg.join(''), sender: 'test', isLoading, isConnected})}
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

// called from the screen once from ask baazi has to be called.

navigation.navigate(ScreensMap.AskBaaziScreen.name, {
  query: {
    data: { heading: 'select date for analysze hand', options: [{ label: '', value: '' }, { label: '', value: '' }] },
    intent: 'analyze_hand_date_selection',
    intentParams: {
      hand_id: handData.handId,
      userId: '7659736t95'
    },
    type: CHAT_TYPE.SELECT,
    sender: 'user'
  }
})

// called from the screen once from ask baazi has to be called.