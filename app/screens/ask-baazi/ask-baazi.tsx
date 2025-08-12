import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ImageBackground,
  Text,
  View,
  Image,
  NativeSyntheticEvent,
  NativeScrollEvent,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  KeyboardEvent
} from 'react-native'
import { renderChatItem } from './hooks/useChatAdapter.tsx'
import { useModalManager } from './hooks/useModalManager.ts'
import { useChatComs } from './hooks/useChatComs.tsx'
import { CustomTouchableOpacity, ScreenHeader, ChatBotHeader } from '@poker-shots/components'
import { useNavigation } from '@react-navigation/native'
import { styles } from './ask-baazi.style.tsx'
import BackIcon from '../../assets/svgs/back-icon.svg.tsx'
import { TRANSLATIONS } from '../../constants/Translations.ts'
import { getImage, SVGS } from '@poker-shots/assets'
import { Device } from '@poker-shots/utils'
import { ScrollView, TouchableWithoutFeedback } from 'react-native-gesture-handler'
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
import { AskMeAnything } from './components/ask-me-anything'
import { ScreensMap } from '@poker-shots/constants'
import { LinearGradient } from 'expo-linear-gradient'
import { colors } from '@poker-shots/theme'
import { useSenseiHistoryStore } from '../../store/sensei-history-store.ts'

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
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false)
  const { query = {}, screenNameRef: mobileScreenNameRef } = route?.params ?? {}

  const { intentParams, selectedGameType: gametype } = query
  const { messages, handleSend } = useChatComs()
  const { setOpenDesktopSensei, showScrollToTopButton, setShowScrollToTopButton } = useSenseiHistoryStore()
  const { showChatbotHandHistoryModal, setShowChatbotHandHistoryModal, handHistoryData, setHandHistoryData, setSelectedTag } =
    useChatbotHandHistoryModalStore()

  const {
    messages: streamingMessage,
    isConnected,
    setMessages: setStreamingMessages,
    isLoadingMessages,
    isStreaming
  } = useWebSocket(paramsToPass?.user_id || intentParams?.user_id || AppConfig?.userId)

  const scrollViewRef = useRef(null)
  const streamingMessageRef = useRef(streamingMessage)

  useEffect(() => {
    const handleKeyboardShow = (e: KeyboardEvent) => setIsKeyboardVisible(true)
    const handleKeyboardHide = (e: KeyboardEvent) => setIsKeyboardVisible(false)

    const showSubscription = Keyboard.addListener('keyboardDidShow', handleKeyboardShow)
    const hideSubscription = Keyboard.addListener('keyboardDidHide', handleKeyboardHide)

    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])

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

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent
    const yOffset = Device.isWeb ? event.nativeEvent.contentOffset.y >= 100 : event.nativeEvent.contentOffset.y >= 200
    const isAtBottom = Math.ceil(contentOffset.y + layoutMeasurement.height) >= contentSize.height - 100

    if (isAtBottom) setShowScrollToTopButton(false)
    else setShowScrollToTopButton(yOffset)
  }

  const handleScrollToTop = () => {
    createGAEvent(GA_EVENT_NAMES.SENSEI_SCROLL_TOP_CLICKED, { screenName: screenNameRef?.current || mobileScreenNameRef?.current })
    scrollViewRef.current?.scrollTo({ y: 0, animated: true })
  }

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
  const onAskAnything = (item: any) => {
    handleSend({
      apiUrl: '/v1/ask-baazi/chat-request',
      selectedItemDetails: item,
      initialParamsToPass: { user_id: AppConfig.userId, message: item.onSelectionProps.data },
      streamingMessage: streamingMessageRef.current,
      setStreamingMessages,
      setHandHistoryData,
      setShowChatbotHandHistoryModal,
      setSelectedTag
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
          return renderChatItem({
            chatItemData: messageDetails,
            onChatItemClick,
            extraProps: { isKeyboardVisible: isKeyboardVisible, isFirstRender: i }
          })
        }
      })
      return chatItem
    } else {
      return <></>
    }
  }, [messages.length, isKeyboardVisible, i])

  const handleHistoryPress = () => {
    createGAEvent(GA_EVENT_NAMES.SENSEI_HISTORY_CLICKED, { screenName: screenNameRef?.current || mobileScreenNameRef?.current })
    Device.isWeb ? setOpenDesktopSensei(true) : navigation.navigate(ScreensMap.AskBaaziHistoryScreen.name)
  }

  return (
    <KeyboardAvoidingView style={styles.ModalContainer} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.Container}>
        {i === 0 ? (
          <View style={{ width: '100%' }}>
            <View
              style={{
                position: 'absolute', // 👈 Make parent absolute
                top: 50,
                left: 0,
                right: 0,
                height: getIsWeb() && handInfo ? 120 : 60, // or whatever fits your use case
                zIndex: 99999999999, // keep it on top
                flexDirection: Device.isWeb ? 'column' : 'row',
                justifyContent: Device.isWeb ? 'center' : 'space-between',
                paddingRight: 16,
                paddingLeft: Device.isWeb ? 16 : 4
              }}
            >
              <CustomTouchableOpacity
                style={[
                  {
                    zIndex: 99999999,
                    padding: 10
                  },
                  Device.isWeb && {
                    transform: [{ rotate: '270deg' }, { translateX: 184 }, { translateY: 148 }]
                  }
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
                  style={{ ...styles.IconBack }}
                  hitSlop={styles.IconBackHitSlop}
                />
              </CustomTouchableOpacity>
              {!handInfo && (
                <CustomTouchableOpacity
                  style={{ cursor: 'pointer', alignItems: getIsWeb() ? 'flex-end' : undefined, bottom: getIsWeb() ? 50 : -15 }}
                  onPress={handleHistoryPress}
                >
                  <LinearGradient
                    style={styles.SenseiHistoryButton}
                    colors={[colors.palette.whiteT08, colors.palette.whiteT12]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <SVGS.SenseiHistory />
                    <Text style={styles.SenseiHistoryButtonText}>Sensei History</Text>
                  </LinearGradient>
                </CustomTouchableOpacity>
              )}
            </View>
            {!handInfo && Device.isWeb && (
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
                    resizeMode="cover"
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
                        right: 12,
                        zIndex: 99999
                      }}
                    />
                  </ImageBackground>
                </View>
              </>
            )}
            {!handInfo && !Device.isWeb && (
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
                    source={getImage('sensei_mobile_banner')}
                    style={styles.background}
                    resizeMode="cover"
                    imageStyle={{ borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}
                  >
                    <View style={styles.lottieContainer}>
                      <PlatformLottieView source={require('../../assets/animations/sensei.json')} autoPlay style={styles.lottieIcon} />
                    </View>
                  </ImageBackground>
                </View>
              </>
            )}
          </View>
        ) : (
          <>
            {!Device.isWeb && <ScreenHeader title="Sensei" />}
            {Device.isWeb && <ChatBotHeader title="Sensei" />}
          </>
        )}
        <ScrollView
          style={{ marginTop: Device.isWeb && handInfo ? 20 : 0 }}
          ref={scrollViewRef}
          keyboardShouldPersistTaps="never"
          onContentSizeChange={() => scrollViewRef?.current?.scrollToEnd({ animated: true })}
          onScroll={handleScroll}
        >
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
        {showScrollToTopButton && !isStreaming && (
          <View style={styles.ScrollToTopContainer}>
            <CustomTouchableOpacity onPress={handleScrollToTop} style={styles.ScrollToTop}>
              <SVGS.ScrollToTop />
            </CustomTouchableOpacity>
          </View>
        )}
        <AskMeAnything onAskAnything={onAskAnything} />
      </View>
      {showChatbotHandHistoryModal && <HandListingCardsModal onChatItemClick={onChatItemClick} />}
    </KeyboardAvoidingView>
  )
}
