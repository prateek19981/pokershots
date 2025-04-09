import React from 'react'
import MessageBubble from '../components/MessageBubble'
import { OptionCard, OptionItem } from '../components/OptionCard'
import { CHAT_TYPE } from '../constants'
import { HomeTrayList } from '../components/homeTray/HomeTrayList'

// This is a regular function, not a component, so no hooks are used
export const renderChatItem = ({chatItemData, onChatItemClick }) => {

  const { type, data, sender, title } = chatItemData ?? {}
  switch (type) {
    case CHAT_TYPE.OPTIONS_CARD:
      return (
        <MessageBubble>
          <OptionCard title={title}>
            {data?.map?.((cardDetails: { label: string }) => (
              <OptionItem title={cardDetails.tag}  onChatItemClick= {onChatItemClick} chatItemData={chatItemData} />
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
    default:
      return null
  }
}
