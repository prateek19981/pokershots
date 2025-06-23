import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ImageBackground, Text, View, Image } from 'react-native'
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
import { GA_EVENT_NAMES } from '../../utils/ga-events.ts'
import { createGAEvent } from '../../utils/ga-events.ts'

interface Props {
  route?: ObjectType
  askQuery?: ObjectType
  initialUrl?: string
  selectedGameType?: string
  paramsToPass?: any
  setShowChatbot?: (p0: boolean) => void
  setShowChatbot2?: (p0: boolean) => void
  handInfo?: boolean
  setShowChatbotHandInfo?: (p0: boolean) => void
  screenNameRef?: any
}

let i = 0

export const AskBaaziScreen: React.FC<Props> = ({
  route,
  initialUrl = '/v2/sensei/home-options',
  paramsToPass = undefined,
  selectedGameType,
  setShowChatbot = () => {},
  setShowChatbot2 = () => {},
  handInfo = false,
  setShowChatbotHandInfo = () => {},
  screenNameRef
}) => {
  const navigation = useNavigation()
  const { query = {}, screenNameRef: mobileScreenNameRef } = route?.params ?? {}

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
    let urlToCallInitially = intentParams?.initialUrl || initialUrl
    const initialParamsToPass = intentParams?.paramsToPass || paramsToPass
    if (handInfo) {
      urlToCallInitially = '/v2/ask-baazi/stream-request'
    }

    handleSend({
      apiUrl: urlToCallInitially,
      initialParamsToPass,
      selectedGameType: selectedGameType || gametype
    })
  }, [handInfo])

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
  }, [handInfo, setShowChatbotHandInfo, setShowChatbot, navigation])

  useEffect(() => {
    streamingMessageRef.current = streamingMessage
  }, [streamingMessage])

  const onChatItemClick = (item: any) => {
    handleSend({
      selectedItemDetails: item,
      streamingMessage: streamingMessageRef.current,
      setStreamingMessages,
      setHandHistoryData,
      setShowChatbotHandHistoryModal,
      setSelectedTag,
      selectedGameType: selectedGameType || gametype
    })
    if (item.tag) {
      createGAEvent(GA_EVENT_NAMES.SENSEI_TAG_CLICKED, {
        senseiOptionSelectedValue: item.title,
        screenName: screenNameRef?.current || mobileScreenNameRef?.cuurent
      })
    } else if (item.handId) {
      createGAEvent(GA_EVENT_NAMES.SENSEI_HANDID_CLICKED, {
        senseiOptionSelectedValue: item.handId,
        screenName: screenNameRef?.current || mobileScreenNameRef?.current
      })
    } else {
      createGAEvent(GA_EVENT_NAMES.SENSEI_OPTION_SELECTED, {
        senseiOptionSelectedValue: item.title,
        screenName: screenNameRef?.current || mobileScreenNameRef?.current
      })
    }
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
    <>
      <View style={styles.Container}>
        {i === 0 ? (
          <View style={{ width: '100%' }}>
            <CustomTouchableOpacity
              style={[
                { position: 'absolute', zIndex: 99999999, top: 50, left: 12 },
                getIsWeb() && { transform: [{ rotate: '270deg' }, { translateX: 184 }, { translateY: 148 }], right: 10, padding: 10 }
              ]}
              onPress={goBack}
            >
              {handInfo && (
                <ScreenHeader
                  title={'Sensei'}
                  handInfo={handInfo}
                  containerStyle={{ position: 'relative', top: -132, left: -87 }}
                  onBackButtonPress={goBack}
                  isSenseiHeader={true}
                  rightComponent={
                    <IconHeader
                      onPress={goBack}
                      icon={'header-back'}
                      size={getIsWeb() ? 16 : 34}
                      color="white"
                      style={[styles.IconBack, { transform: [{ rotate: '270deg' }], position: 'relative', bottom: 10 }]}
                      hitSlop={styles.IconBackHitSlop}
                    />
                  }
                />
              )}
              <IconHeader
                onPress={goBack}
                icon={'header-back'}
                size={getIsWeb() ? 16 : 34}
                color="white"
                style={styles.IconBack}
                hitSlop={styles.IconBackHitSlop}
              />
            </CustomTouchableOpacity>
            {!handInfo && getIsWeb() && (
              <>
                <View
                  style={{
                    width: '100%',
                    borderBottomLeftRadius: 30,
                    borderBottomRightRadius: 30,
                    overflow: 'hidden'
                  }}
                >
                  <ImageBackground
                    source={getImage('sensei_banner1')}
                    style={styles.background}
                    resizeMode="contain"
                    imageStyle={{ borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}
                  >
                    <PlatformLottieView
                      source={require('../../assets/animations/sensei.json')}
                      autoPlay
                      style={{
                        width: 100,
                        height: 100,
                        position: 'absolute',
                        top: 112,
                        right: 18,
                        zIndex: 99999
                      }}
                    />
                  </ImageBackground>
                </View>
              </>
            )}
            {!handInfo && !getIsWeb() && (
              <>
                <View
                  style={{
                    width: '100%',
                    borderBottomLeftRadius: 30,
                    borderBottomRightRadius: 30,
                    overflow: 'hidden'
                  }}
                >
                  <ImageBackground
                    source={getImage('sensei_banner')}
                    style={styles.background}
                    resizeMode="cover"
                    imageStyle={{ borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}
                  >
                    <ImageBackground source={getImage('sensei_circles')} style={styles.circles} resizeMode="contain">
                      <PlatformLottieView
                        source={require('../../assets/animations/sensei.json')}
                        autoPlay
                        style={{
                          width: 65,
                          height: 65,
                          position: 'absolute',
                          top: 43,
                          right: 42,
                          zIndex: 99999
                        }}
                      />
                    </ImageBackground>
                  </ImageBackground>
                </View>
              </>
            )}
          </View>
        ) : (
          <>
            {!Device.isWeb && <ScreenHeader title="Sensei" />}
            {Device.isWeb && <ChatBotHeader />}
          </>
        )}
        <ScrollView ref={scrollViewRef} onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}>
          {chatItems}
          {streamingMessage &&
            streamingMessage.length > 0 &&
            renderChatItem({
              chatItemData: { data: streamingMessage.join('') },
              onChatItemClick: () => {},
              typeOfMessage: CHAT_TYPE.MARK_DOWN_TEXT,
              extraProps: { shouldShowPulsatingDot: true, shouldAddMinWidth: true }
            })}
        </ScrollView>
      </View>
      {showChatbotHandHistoryModal && <HandListingCardsModal onChatItemClick={onChatItemClick} />}
    </>
  )
}
