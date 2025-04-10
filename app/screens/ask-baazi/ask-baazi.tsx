import React, { useCallback, useEffect, useMemo } from 'react'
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
interface Props {
  route?: ObjectType
  askQuery?: ObjectType
  initialUrl?: string
}

let i = 0

const renderChatItems = (messages, updateModalState, onChatItemClick ) =>  {
  const chatItems = messages.map((messageDetails) => {
    if (messageDetails.type === CHAT_TYPE.BOTTOM_SHEET) {
      updateModalState(messageDetails)
    } else {
      return renderChatItem({ chatItemData: messageDetails, onChatItemClick })
    }
  })
  return chatItems
}

// create a sample json that is expected and prefill with context value.
export const AskBaaziScreen: React.FC<Props> = ({ route, askQuery, initialUrl = '/v1/sensei/home-options' }) => {
  const navigation = useNavigation()
  const { query = {} } = route?.params ?? {}
  const { messages, handleSend } = useChatComs({askQuery, query})
  const { modalState, updateModalState, closeHandHistoryModal } = useModalManager()
  const scrollViewRef = useRef(null)

  // Load chat history on component mount
  useEffect(() => {
    handleSend({apiUrl: initialUrl})
  }, [])

  const goBack = useCallback(() => {
    i = 0
    navigation.goBack()
  }, [])

  const onChatItemClick = (item) => {
    console.log('on chat click', item)
    closeHandHistoryModal()
    handleSend({selectedItemDetails: item})
    i++
  }

  return (
    <View style={styles.Container}>
      {i === 0
        ? <ImageBackground source={getImage('sensei_banner')} style={styles.background} resizeMode='stretch' /> :
        <>
          {!Device.isWeb && <ScreenHeader title="Sensei" />}
          {/* Chat history */}
          {Device.isWeb && <ChatBotHeader />}
        </>}
      <ScrollView
        style={{ flex: 1 }}
        ref={scrollViewRef}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {renderChatItems(messages, updateModalState, onChatItemClick )}
      </ScrollView>
      {/* Chat Input */}
      <View style={styles.InputContainer}>
        <CustomTouchableOpacity activeOpacity={0.5} style={styles.BackButtonContainer} onPress={goBack}>
          <BackIcon />
          <Text style={styles.BackButtonText}>{TRANSLATIONS.ASK_BAAZI.back_to_menu}</Text>
        </CustomTouchableOpacity>
      </View>
      {!isWeb() && <HandListingCardsModal
        isVisible={modalState.showModal}
        onClose={closeHandHistoryModal}
        data={modalState.data}
        onChatItemClick={onChatItemClick}
      />}
    </View>
  )
}