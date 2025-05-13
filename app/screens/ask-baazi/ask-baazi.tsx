import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ImageBackground, Text, View } from 'react-native'
import { renderChatItem } from './hooks/useChatAdapter.tsx'
import { useModalManager } from './hooks/useModalManager.ts'
import { useChatComs } from './hooks/useChatComs.tsx'
import { CustomTouchableOpacity, ScreenHeader, ChatBotHeader } from '@poker-shots/components'
import { useNavigation } from '@react-navigation/native'
import { styles } from './ask-baazi.style.tsx'
import BackIcon from '../../assets/svgs/back-icon.svg.tsx'
import { TRANSLATIONS } from '../../constants/Translations.ts'
import { getImage } from '@poker-shots/assets'
import { Device } from '@poker-shots/utils'
import { ScrollView } from 'react-native-gesture-handler'
import { useRef } from 'react'
import { HandListingCardsModal } from './components/handListingCardsModal/HandListingCardsModal.tsx'
import { CHAT_TYPE } from './constants.ts'
import { isWeb } from 'react-native-reanimated/src/reanimated2/PlatformChecker.ts'
import { useWebSocket } from '../../components/web-socket-provider/useWebSocket.tsx'
import { getIsWeb } from '@poker-shots/utils'
import { useChatbotHandHistoryModalStore } from '../../store/chatbot-store.ts'
import { AppConfig } from '@poker-shots/services'
import LottieView from 'lottie-react-native'
import { IconHeader } from '../../components/icon-header'
import PlatformLottieView from '../../components/platform-aware-lottie/PlatformLottie.tsx'
interface Props {
  route?: ObjectType
  askQuery?: ObjectType
  initialUrl?: string
  selectedGameType?: string
}

let i = 0

// create a sample json that is expected and prefill with context value.
export const AskBaaziScreen: React.FC<Props> = ({
  route,
  initialUrl = '/v2/sensei/home-options',
  paramsToPass = undefined,
  selectedGameType,
  setShowChatbot = (p0: boolean) => {},
  setShowChatbot2 = (p0: boolean) => {},
  handInfo = false,
  setShowChatbotHandInfo = (p0: boolean) => {}
}) => {
  const navigation = useNavigation()
  const { query = {} } = route?.params ?? {}
  const { intentParams, selectedGameType: gametype } = query

  const { messages, handleSend } = useChatComs()
  const { showChatbotHandHistoryModal, setShowChatbotHandHistoryModal, handHistoryData, setHandHistoryData, setSelectedTag } =
    useChatbotHandHistoryModalStore()
  const {
    messages: streamingMessage,
    isConnected,
    setMessages: setStreamingMessages,
    isLoadingMessages
  } = useWebSocket(paramsToPass?.user_id || intentParams?.user_id || AppConfig?.userId)
  const scrollViewRef = useRef(null)
  const streamingMessageRef = useRef(streamingMessage)

  // Load chat history on component mount
  useEffect(() => {
    const urlToCallInitially = intentParams?.initialUrl || initialUrl
    const initialParamsToPass = intentParams?.paramsToPass || paramsToPass
    handleSend({ apiUrl: urlToCallInitially, initialParamsToPass, selectedGameType: selectedGameType || gametype })
  }, [])

  useEffect(() => {
    i = 0
  }, [])

  const goBack = useCallback(() => {
    i = 0
    if (getIsWeb()) {
      if (handInfo) {
        setShowChatbotHandInfo(false)
        return
      }
      setShowChatbot(false)
      return
    }
    navigation.goBack()
  }, [])

  useEffect(() => {
    streamingMessageRef.current = streamingMessage
  }, [streamingMessage])

  const onChatItemClick = (item) => {
    handleSend({
      selectedItemDetails: item,
      streamingMessage: streamingMessageRef.current,
      setStreamingMessages,
      setHandHistoryData,
      setShowChatbotHandHistoryModal,
      setSelectedTag,
      selectedGameType: selectedGameType || gametype
    })
    setShowChatbotHandHistoryModal(false)
    i++
  }

  const chatItems = useMemo(() => {
    if (Array.isArray(messages) && messages.length > 0) {
      const chatItem = messages?.map((messageDetails) => {
        if (messageDetails?.type === CHAT_TYPE.BOTTOM_SHEET) {
          return null
        } else {
          return renderChatItem({ chatItemData: messageDetails, onChatItemClick })
        }
      })
      return chatItem
    } else {
      return <></>
    }
  }, [messages.length])

  return (
    <View style={styles.Container}>
      {i === 0 ? (
        <View>
          <CustomTouchableOpacity
            style={[
              { position: 'absolute', zIndex: 99999999, top: 50, left: 12 },
              getIsWeb() && { transform: [{ rotate: '270deg' }, { translateX: 184 }, { translateY: 148 }], right: 10, padding: 10 }
            ]}
          >
            {handInfo && <ScreenHeader title={'Sensei'} handInfo={handInfo} />}
            <IconHeader
              onPress={goBack}
              icon={'header-back'}
              size={getIsWeb() ? 16 : 34}
              color="white"
              style={styles.IconBack}
              hitSlop={styles.IconBackHitSlop}
            />
          </CustomTouchableOpacity>
          {!handInfo && (
            <PlatformLottieView
              source={require('../../assets/animations/sensei.json')}
              autoPlay
              style={
                !getIsWeb()
                  ? { width: 90, height: 90, position: 'absolute', top: 160, right: 28, zIndex: 99999 }
                  : { width: 65, height: 65, position: 'absolute', top: 128, right: 30, zIndex: 99999 }
              }
            />
          )}
          {!handInfo && <ImageBackground source={getImage('sensei_banner')} style={styles.background} resizeMode="stretch" />}
        </View>
      ) : (
        <>
          {!Device.isWeb && <ScreenHeader title="Sensei" />}
          {/* Chat history */}
          {Device.isWeb && <ChatBotHeader />}
        </>
      )}
      <ScrollView ref={scrollViewRef} onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}>
        {/* {renderChatItems(messages, updateModalState, onChatItemClick )} */}
        {chatItems}
        {streamingMessage &&
          streamingMessage.length > 0 &&
          renderChatItem({
            chatItemData: { data: streamingMessage.join('') },
            onChatItemClick: () => {},
            typeOfMessage: CHAT_TYPE.MARK_DOWN_TEXT,
            extraProps: { shouldShowPulsatingDot: true }
          })}
      </ScrollView>
      {/* Chat Input */}
      {/* <View style={styles.InputContainer}>
        <CustomTouchableOpacity activeOpacity={0.5} style={styles.BackButtonContainer} onPress={goBack}>
          <BackIcon />
          <Text style={styles.BackButtonText}>{TRANSLATIONS.ASK_BAAZI.back_to_menu}</Text>
        </CustomTouchableOpacity>
      </View> */}
      {showChatbotHandHistoryModal && <HandListingCardsModal onChatItemClick={onChatItemClick} />}
    </View>
  )
}
