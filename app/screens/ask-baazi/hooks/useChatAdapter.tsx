import React, { useEffect } from 'react'
import MessageBubble from '../components/MessageBubble'
import { OptionCard, OptionItem } from '../components/OptionCard'
import { CHAT_TYPE } from '../constants'
import { HomeTrayList } from '../components/homeTray/HomeTrayList'
import { View } from 'react-native'
import { styles } from './useChatAdapter.styles'
import { HandCard } from '../components/hand-card'
import { MarkdownMessageWithDot } from '../components/MarkDownMessageWithLoading'
import { getIsWeb } from '@poker-shots/utils'

// This is a regular function, not a component, so no hooks are used
export const renderChatItem = ({ chatItemData, onChatItemClick, typeOfMessage, extraProps }) => {
  const { isKeyboardVisible = false, isFirstRender } = extraProps
  const { type: messageType, data, sender, title } = chatItemData ?? {}
  const type = typeOfMessage || messageType
  switch (type) {
    case CHAT_TYPE.OPTIONS_CARD:
      return (
        <View style={styles.TopContainer}>
          <MessageBubble>
            <OptionCard title={title}>
              {data?.map?.((cardDetails, index) => (
                <OptionItem
                  title={cardDetails?.tag}
                  onChatItemClick={onChatItemClick}
                  chatItemData={chatItemData}
                  cardDetails={cardDetails}
                  index={index}
                  totalItems={data?.length}
                />
              ))}
            </OptionCard>
          </MessageBubble>
        </View>
      )
    case CHAT_TYPE.TEXT:
      return <MessageBubble sender={sender} text={data} />
    case CHAT_TYPE.PLAIN_TEXT:
      return <MessageBubble text={data} sender={sender} />
    case CHAT_TYPE.HOME_TRAY:
      return (
        <View style={getIsWeb() ? null : { marginTop: isKeyboardVisible && isFirstRender === 0 ? 20 : 200 }}>
          <HomeTrayList details={data} title={title} onChatItemClick={onChatItemClick} />
        </View>
      )
    case CHAT_TYPE.CARD:
      return <HandCard data={data} />
    case CHAT_TYPE.MARK_DOWN_TEXT:
      return <MarkdownMessageWithDot sender={sender} data={data} extraProps={extraProps} />
    default:
      return null
  }
}
