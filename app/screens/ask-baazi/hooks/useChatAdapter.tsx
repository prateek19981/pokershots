import React from 'react'
import MessageBubble from '../components/MessageBubble'
import { OptionCard, OptionItem } from '../components/OptionCard'
import { CHAT_TYPE } from '../constants'
import Markdown from 'react-native-markdown-display'
import { Text } from 'react-native'
import { HomeTrayList } from '../components/homeTray/HomeTrayList'

export const useChatAdapter = () => {
  // const handleChatClick = useProcessUserResponse();
  const renderChat = ({chatItemData, onChatItemClick = () => {}}) => {

    const { type, data, sender, title } = chatItemData ?? {}
    switch (type) {
      case CHAT_TYPE.OPTIONS_CARD:
        return (
          <MessageBubble>
            <OptionCard title={title}>
              {data?.map?.((cardDetails: { label: string }) => (
                <OptionItem title={cardDetails.tag} onPress={() => onChatItemClick(chatItemData)} />
              ))}
            </OptionCard>
          </MessageBubble>
        )
      case CHAT_TYPE.TEXT:
      case CHAT_TYPE.text:
        return (
          <MessageBubble sender={sender} text={data} />
        )
      case CHAT_TYPE.PLAIN_TEXT:
        return <MessageBubble text={data} sender={sender} />
      case CHAT_TYPE.HOME_TRAY:
        return <MessageBubble sender={sender}>
          <HomeTrayList details={data} title={title} onChatItemClick={onChatItemClick}/>
        </MessageBubble>
      // case CHAT_TYPE.SELECT:
      //   return <Select handleChatClick={handleChatClick} />
      default:
        return null
    }
  }
  const processUserResponse = (data) => {
    // modify this to implement raw text input.
  }
  return {
    renderChat,
    processUserResponse
  }
}
