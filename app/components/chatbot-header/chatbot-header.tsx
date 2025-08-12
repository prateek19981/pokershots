import { SVGS } from '@poker-shots/assets'
import React, { FC } from 'react'
import { Text, View } from 'react-native'
import { styles } from './chatbot-header.styles'
import { colors } from '@poker-shots/theme'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { useChatbotStore } from '../../store/chatbot-store'
import { useSenseiHistoryStore } from '../../store/sensei-history-store'

interface ChatBotHeaderProps {
  title: string
}
export const ChatBotHeader: FC<ChatBotHeaderProps> = ({ title = 'Sensei' }) => {
  const { showChatbot, setShowChatbot } = useChatbotStore()
  const { openDesktopSensei, setOpenDesktopSensei } = useSenseiHistoryStore()

  const handleClose = () => {
    if (openDesktopSensei) {
      setOpenDesktopSensei(false)
    } else {
      setShowChatbot(false)
    }
  }
  return (
    <View style={styles.HeaderContainer}>
      <Text style={styles.HeaderTitle}>{title}</Text>
      <CustomTouchableOpacity onPress={handleClose}>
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
