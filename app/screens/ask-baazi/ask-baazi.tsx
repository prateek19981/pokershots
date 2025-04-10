import React, { useCallback, useEffect, useMemo } from 'react'
import { Text, View } from 'react-native'
import { renderChatItem } from './hooks/useChatAdapter.tsx'
import { useModalManager } from './hooks/useModalManager.ts'
import { useChatComs } from './hooks/useChatComs.tsx'
import { CustomTouchableOpacity, ScreenHeader, ChatBotHeader } from '@poker-shots/components'
import { useNavigation } from '@react-navigation/native'
import { styles } from './ask-baazi.style.tsx'
import BackIcon from '../../assets/svgs/back-icon.svg.tsx'
import { TRANSLATIONS } from '../../constants/Translations.ts'
import { Device } from '@poker-shots/utils'
import { ScrollView } from 'react-native-gesture-handler'
import { useRef } from 'react'
import { HandListingCardsModal } from './components/handListingCardsModal/HandListingCardsModal.tsx'
import { CHAT_TYPE } from './constants.ts'
import { isWeb } from 'react-native-reanimated/src/reanimated2/PlatformChecker.ts'
interface Props {
  route?: ObjectType
  askQuery?: ObjectType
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
export const AskBaaziScreen: React.FC<Props> = ({ route, askQuery, initialUrl = 'temp' }) => {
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
    navigation.goBack()
  }, [])

  const onChatItemClick = (item) => {
    let updatedItem = item
    if (i === 1) {
      updatedItem = {...item, next_url: '/v1/sensei/analyze-tag-hands', tag_id: 'top_hand'}
    }
    handleSend({selectedItemDetails: updatedItem})
    i++
  }

  return (
    <View style={styles.Container}>
      {!Device.isWeb && <ScreenHeader title="Sensei" />}
      {/* Chat history */}
      {Device.isWeb && <ChatBotHeader />}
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
      />}
    </View>
  )
}