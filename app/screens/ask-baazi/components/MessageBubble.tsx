import React, { ReactElement } from 'react'
import { View, Text } from 'react-native'
import { SENDER_TYPE } from '../constants'
import { styles } from './MessageBubble.styles'

type MessageBubbleProps = {
  text?: string
  sender?: SENDER_TYPE
  children?: ReactElement<any, any>
  shouldAddMinWidth?: boolean
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ text, sender, children, shouldAddMinWidth = false }) => {
  const isUser = sender === SENDER_TYPE.user

  return (
    <View style={[styles.bubbleContainer, isUser ? styles.userContainer : styles.botContainer]}>
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.botBubble, shouldAddMinWidth && styles.addMinWidth]}>
        {!!text && (
          <Text style={[styles.messageText, isUser ? styles.userText : styles.botText]} allowFontScaling={false}>
            {text}
          </Text>
        )}
        {children}
      </View>
    </View>
  )
}

export default MessageBubble
