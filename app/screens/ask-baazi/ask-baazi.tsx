import React, { useCallback, useEffect } from 'react'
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

interface Props {
  route?: ObjectType
  askQuery?: ObjectType
}
// create a sample json that is expected and prefill with context value.
export const AskBaaziScreen: React.FC<Props> = ({ route, askQuery }) => {
  const navigation = useNavigation()
  const { messages, handleSend } = useChatComs()
  const { renderChat, processUserResponse } = useChatAdapter()
  const { query } = route?.params ?? {}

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
      {!Device.isWeb && <ScreenHeader title="Ask Baazi" rightComponent={headerRightComponent} />}
      {/* Chat history */}
      {Device.isWeb && <ChatBotHeader />}
      <FlatList
        data={messages}
        // replace with a unique id when chat arch is implemented
        keyExtractor={(item) => `${item.intent}${item.sender}${item.data}`}
        renderItem={({ item }) => renderChat(item, processUserResponse)}
        contentContainerStyle={styles.MessageList}
        style={styles.MessageListContainer}
      />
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
