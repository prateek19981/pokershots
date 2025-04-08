import React from 'react'
import MessageBubble from '../components/MessageBubble'
import { OptionCard, OptionItem } from '../components/OptionCard'
import { CHAT_TYPE } from '../constants'
import Markdown from 'react-native-markdown-display'
import ChatLoading from '../../hand-info/components/chat-loading'
import { useEffect, useState } from 'react'
import { Text } from 'react-native-svg'
import { LoaderView } from '@poker-shots/components'
import PulsatingDot from '../../hand-info/components/chat-loading/chat-loading'

export const useChatAdapter = () => {
  // const handleChatClick = useProcessUserResponse();
  const renderChat = (chatItemData, onChatPress = () => {}, isConnected) => {
    const { type, data, sender, isLoading } = chatItemData ?? {}
    switch (type) {
      case CHAT_TYPE.OPTIONS_CARD:
        return (
          <MessageBubble>
            <OptionCard title={data.title}>
              {data?.options?.map?.((d: { label: string }) => (
                <OptionItem title={d.label} onPress={() => onChatPress({ chatItemData, selectionData: d })} />
              ))}
            </OptionCard>
          </MessageBubble>
        )
      case CHAT_TYPE.TEXT:
        return (
          <MessageBubble sender={sender}>
            <>
              <Markdown>{data}</Markdown>
              {isConnected ? <Text>connected</Text> : <Text>disconnected</Text>}
            </>
          </MessageBubble>
        )
      case CHAT_TYPE.PLAIN_TEXT:
        return <MessageBubble text={data} sender={sender} />
      case CHAT_TYPE.SELECT:
        return <Select handleChatClick={handleChatClick} />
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
