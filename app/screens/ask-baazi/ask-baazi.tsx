import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, Text, View } from 'react-native'
import { renderChatItem, useModalManager } from './hooks/useChatAdapter.tsx'
import { useChatComs } from './hooks/useChatComs.tsx'
import { CustomTouchableOpacity, ScreenHeader, ChatBotHeader } from '@poker-shots/components'
import { useNavigation } from '@react-navigation/native'
import { styles } from './ask-baazi.style.tsx'
import BackIcon from '../../assets/svgs/back-icon.svg.tsx'
import { TRANSLATIONS } from '../../constants/Translations.ts'
import { Device, getIsWeb } from '@poker-shots/utils'
import { ScrollView } from 'react-native-gesture-handler'
import { useRef } from 'react'
import { HandListingCardsModal } from './components/handListingCardsModal/HandListingCardsModal.tsx'
interface Props {
  route?: ObjectType
  askQuery?: ObjectType
}

// create a sample json that is expected and prefill with context value.
export const AskBaaziScreen: React.FC<Props> = ({ route, askQuery, initialUrl = 'temp' }) => {
  const navigation = useNavigation()
  const { query = {} } = route?.params ?? {}
  const { messages, handleSend } = useChatComs({askQuery, query})
  const { modalState, checkForModals, closeHandHistoryModal } = useModalManager()
  const scrollViewRef = useRef(null)

  // Load chat history on component mount
  useEffect(() => {
    handleSend({apiUrl: initialUrl})
  }, [])

  const abc = { // Add sender type for identifying who sent the message
    type: 'HAND_HISTORY_LIST'
  }

  useEffect(() => {
    checkForModals(abc)
  }, [])

  const goBack = useCallback(() => {
    navigation.goBack()
  }, [])

  const onChatItemClick = (item) => {
    console.log('dsadsadsa', item)
    handleSend({selectedItemDetails: item})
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
        {messages.map((messageDetails) => renderChatItem({ chatItemData: messageDetails, onChatItemClick }))}
      </ScrollView>
      {/* Chat Input */}
      <View style={styles.InputContainer}>
        <CustomTouchableOpacity activeOpacity={0.5} style={styles.BackButtonContainer} onPress={goBack}>
          <BackIcon />
          <Text style={styles.BackButtonText}>{TRANSLATIONS.ASK_BAAZI.back_to_menu}</Text>
        </CustomTouchableOpacity>
      </View>
      <HandListingCardsModal
        isVisible={modalState.showHandHistoryModal}
        onClose={closeHandHistoryModal}
        data={modalState.handHistoryData}
      />
    </View>
  )
}