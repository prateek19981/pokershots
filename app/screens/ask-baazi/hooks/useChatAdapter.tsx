import React, { useEffect } from 'react'
import MessageBubble from '../components/MessageBubble'
import { OptionCard, OptionItem } from '../components/OptionCard'
import { CHAT_TYPE } from '../constants'
import { HomeTrayList } from '../components/homeTray/HomeTrayList'
import { View } from 'react-native'
import { styles } from './useChatAdapter.styles'
import { HandCard } from '../components/hand-card'
import Markdown from 'react-native-markdown-display'
import PulsatingDot from '../../hand-info/components/chat-loading/chat-loading'
import { useState } from 'react'

// This is a regular function, not a component, so no hooks are used
export const renderChatItem = ({chatItemData, onChatItemClick, typeOfMessage }) => {

  const { type: messageType, data, sender, title } = chatItemData ?? {}
  const type = typeOfMessage || messageType
  const [showPulsatingDot, setShowPulsatingDot] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setShowPulsatingDot(false)

    }, 7000)

  }, [])

  switch (type) {
    case CHAT_TYPE.OPTIONS_CARD:
      return (
        <View style={styles.TopContainer}>
          <MessageBubble >
            <OptionCard title={title}>
              {data?.map?.((cardDetails, index) => (
                <OptionItem title={cardDetails?.tag}  onChatItemClick= {onChatItemClick} chatItemData={chatItemData} cardDetails={cardDetails} index={index} totalItems={data?.length}/>
              ))}
            </OptionCard>
          </MessageBubble>
        </View>
      )
    case CHAT_TYPE.TEXT:
      return (
        <MessageBubble sender={sender} text={data} />
      )
    case CHAT_TYPE.PLAIN_TEXT:
      return <MessageBubble text={data} sender={sender} />
    case CHAT_TYPE.HOME_TRAY:
      return <View style={styles.HomeTrayList}><HomeTrayList details={data} title={title} onChatItemClick={onChatItemClick}/></View>
    case CHAT_TYPE.CARD:
      return <HandCard data={data}/>
    case CHAT_TYPE.MARK_DOWN_TEXT:
      return (<MessageBubble sender={sender}>
        <>
          <Markdown>{data}</Markdown>
          { showPulsatingDot && <PulsatingDot />}
        </>
      </MessageBubble>)
    default:
      return null
  }
}
