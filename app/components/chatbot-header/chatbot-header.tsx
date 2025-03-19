import { SVGS } from '@poker-shots/assets'
import React from 'react'
import { Text, View } from 'react-native'
import { styles } from './chatbot-header.styles'
import { colors } from '@poker-shots/theme'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { useChatbotStore } from '../../navigation/app-navigator'

export const ChatBotHeader = () => {
  const { showChatbot, setShowChatbot } = useChatbotStore()
  return (
    <View style={styles.HeaderContainer}>
      <Text style={styles.HeaderTitle}>Ask Baazi</Text>
      <CustomTouchableOpacity onPress={() => setShowChatbot(!showChatbot)}>
        <SVGS.DownArrow
          width={16}
          height={16}
          fill={colors.palette.white}
          fillInner={colors.palette.white}
          fillOuter={colors.palette.white}
        />
      </CustomTouchableOpacity>
    </View>
  )
}
