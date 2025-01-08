
import React, { useCallback, useEffect } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { useChatAdapter } from './hooks/useChatAdapter.tsx'
import { useChatComs } from './hooks/useChatComs.tsx'
import { ScreenHeader } from '@poker-shots/components'
import { AntDesign } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '@poker-shots/constants'
import { styles } from './ask-baazi.style.tsx'
import BackIcon from '../../assets/svgs/back-icon.tsx'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { TRANSLATIONS } from '../../constants/Translations.ts'

interface Props {
  route: ObjectType
}
// create a sample json that is expected and prefill with context value.
export const AskBaaziScreen: React.FC<Props> = ({ route }) => {
  const navigation = useNavigation()
  const { messages, handleSend } = useChatComs()
  const { renderChat, processUserResponse } = useChatAdapter()
  const { bottom } = useSafeAreaInsets()
  const { query } = route.params ?? {}

  // Load chat history on component mount
  useEffect(() => {
    handleSend(query)
  }, [query])

  const openFaqScreen = useCallback(() => {
    navigation.navigate(ScreensMap.FAQScreen.name)
  }, [])

  const headerRightComponent = <TouchableOpacity onPress={openFaqScreen}>
    <View style={styles.FaqBackground}>
      <AntDesign name="questioncircleo" style={styles.FaqIcon} size={16} />
      <Text style={styles.FaqText}>FAQs</Text>
    </View>
  </TouchableOpacity>

  return (
    <View style={styles.Container}>
      <ScreenHeader title='Ask Baazi' rightComponent={headerRightComponent} />
      {/* Chat history */}

      <FlatList
        data={messages}
        // replace with a unique id when chat arch is implemented
        keyExtractor={(item) => `${item.intent}${item.sender}${item.data}`}
        renderItem={({ item }) => renderChat(item, processUserResponse)}
        contentContainerStyle={styles.MessageList}
        style={styles.MessageListContainer}
      />
      {/* Chat Input */}
      <View style={[styles.InputContainer, { paddingBottom: bottom }]}>
        <View style={styles.BackButtonContainer}>
          <BackIcon />
          <Text style={styles.BackButtonText}>
            {TRANSLATIONS.ASK_BAAZI.back_to_menu}
          </Text>
        </View>
        <Text style={styles.InfoText}>
          {TRANSLATIONS.ASK_BAAZI.ask_bazzi_warning}
        </Text>
      </View>
    </View>
  )
}
