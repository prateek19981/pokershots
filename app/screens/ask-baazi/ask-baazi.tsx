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
  const {messages: msg, isConnected, setMessages, isLoading } = useWebSocket()
  const { renderChat, processUserResponse } = useChatAdapter()
  const { query } = route?.params ?? {}
  const scrollViewRef = useRef(null)
  const [showCursor, setShowCursor] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  console.log('prateek', msg)
  const handleStreamRequest = async () => {
    const token = 'eyJhbGciOiJSUzI1NiIsImtpZCI6ImE5ZGRjYTc2YzEyMzMyNmI5ZTJlODJkOGFjNDg0MWU1MzMyMmI3NmEiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoic21vb3RoRW50cnk5OTIwIiwiY3N0X3VpZCI6IjQ5MTE5OTUiLCJjc3RfcGFydG5lcl9pZCI6MTAwMDEsImNzdF9zZiI6NCwiY3N0X2F1dGhfdHlwZSI6ImxvZ2luIiwiY3N0X2RfaWQiOiJjMTJiZjYwYzdiMmYwMTZiMTQyOTE0ZGVmNWM5YjQ4ZDI4MTExY2RkYjRjOTNhZDYzOTRkOTUzOTE0ZTExYTE0IiwiY3N0X3VuYW1lIjoic21vb3RoRW50cnk5OTIwIiwiY3N0X2ZuYW1lIjoiQWlzaHdhcnlhIiwiY3N0X2xuYW1lIjoiR3VwdGEiLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vcG9rZXJiYWF6aS0yOWY2YiIsImF1ZCI6InBva2VyYmFhemktMjlmNmIiLCJhdXRoX3RpbWUiOjE3NDM0OTI1MTcsInVzZXJfaWQiOiI0OTExOTk1Iiwic3ViIjoiNDkxMTk5NSIsImlhdCI6MTc0MzU3MzQ2MywiZXhwIjoxNzQzNTc3MDYzLCJlbWFpbCI6ImFpc2h3YXJ5YS5ndXB0YTA0MDQ5NUBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGhvbmVfbnVtYmVyIjoiKzkxOTg3MTIxNzIwNSIsImZpcmViYXNlIjp7ImlkZW50aXRpZXMiOnsiZW1haWwiOlsiYWlzaHdhcnlhLmd1cHRhMDQwNDk1QGdtYWlsLmNvbSJdLCJwaG9uZSI6WyIrOTE5ODcxMjE3MjA1Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.oems_NGGyqh-XcTrDqD5F4miZKA4y7AY5VUmJIq7tu9XY2pmuHqS3zhcpp-GNElvsAW8hjadZEkFdl39_y98d-qj1xkprWRaEDYteRDpXc4oHvp6mMQabQ0b82O5AD1ZBxdlHmNstjjTyzcFd5TFyw3f3nZGQV_DZygKRIFTz7cj2AkKrXBvZxqL3yiYxYXH3VTtt5YKB9oe7bwrfywHkFDL9OMjtkCmOgBE9RthiVwJiqSprmxmDwFAyC9SnAuFhcON980wIxj_RGp0aadK8HixNMQZZUgjBWHg_F7pClIuqiQARrOPgyABOiMxkm13FQXQk48keDW1n66LhIB2JA'
    try {
      console.log('Streaming API call initiated', token)
      const userId = '4911995'
      const handId = '19762980343'

      const streamResponse = await axios.get('https://psa.pokerbaazi.com/ps/v1/ask-baazi/stream-request', {
        headers: { Authorization: `Bearer ${token}` },
        params: { user_id: userId, hand_id: handId, model_type: 'bedrock' }
      })

      console.log('Streaming completed', streamResponse)
      //setMessages([])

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
    <CustomTouchableOpacity onPress={openFaqScreen}><View style={styles.FaqBackground}><AntDesign name="questioncircleo" style={styles.FaqIcon} size={16} /><Text style={styles.FaqText}>FAQs</Text></View></CustomTouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      {!Device.isWeb && <ScreenHeader title="Ask Baazi" rightComponent={headerRightComponent} />}
      {/* Chat history */}
      {Device.isWeb && <ChatBotHeader />}
      <ScrollView style={{flex: 1}} ref={scrollViewRef} onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {/* {msg.map((messageLetter, index) => ( */}
        {/* <TypingEffect text={msg.join('')} /> */}
        {renderChat({type: 'TEXT', data: msg.join(''), sender: 'test', isLoading})}
        {/* <Text><Markdown>{msg.join('')}</Markdown></Text> */}
        {/* // <Text style={{fontSize: 16, fontWeight: 'bold', }} key={index}>{messageLetter}</Text> */}
        {/* ))} */}
      </ScrollView>
      {/* Chat Input */}
      <View style={styles.InputContainer}><CustomTouchableOpacity activeOpacity={0.5} style={styles.BackButtonContainer} onPress={goBack}><BackIcon /><Text style={styles.BackButtonText}>{TRANSLATIONS.ASK_BAAZI.back_to_menu}</Text></CustomTouchableOpacity><Text style={styles.InfoText}>{TRANSLATIONS.ASK_BAAZI.ask_bazzi_warning}</Text></View></View>
  )
}