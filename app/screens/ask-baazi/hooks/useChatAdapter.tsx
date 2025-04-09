import React from 'react'
import MessageBubble from '../components/MessageBubble'
import { OptionCard, OptionItem } from '../components/OptionCard'
import { CHAT_TYPE } from '../constants'
import { HomeTrayList } from '../components/homeTray/HomeTrayList'

// This is a regular function, not a component, so no hooks are used
export const renderChatItem = ({chatItemData, onChatItemClick, onChatPress = () => {}, handleSwipeModal}) => {
  const { type, data, sender, title } = chatItemData ?? {}

  switch (type) {
    case CHAT_TYPE.OPTIONS_CARD:
      return (
        <MessageBubble>
          <OptionCard title={data?.title || ''}>
            {data?.options?.map?.((d, index) => (
              <OptionItem
                key={index}
                title={d.label}
                onPress={() => onChatPress({ chatItemData, selectionData: d })}
              />
            ))}
          </OptionCard>
        </MessageBubble>
      )
    case CHAT_TYPE.TEXT:
      return <MessageBubble sender={sender} text={data} />
    case CHAT_TYPE.PLAIN_TEXT:
      return <MessageBubble text={data} sender={sender} />
    case CHAT_TYPE.HOME_TRAY:
      return (
        <MessageBubble sender={sender}>
          <HomeTrayList
            details={data}
            title={title}
            onChatItemClick={onChatItemClick}
          />
        </MessageBubble>
      )
    case CHAT_TYPE.HAND_HISTORY_LIST:
      // Return an indicator that a modal should be shown
      // But don't render anything in the chat flow
      handleSwipeModal(data)
      return null
    default:
      return null
  }
}

// This is a separate hook that only manages modal state
export const useModalManager = () => {
  const [modalState, setModalState] = React.useState({
    showHandHistoryModal: false,
    handHistoryData: null
  })

  // Function to check and update modal state based on new chat items
  const checkForModals = (chatItem) => {
    if (!chatItem) return

    const { type, data } = chatItem

    console.log('type', type)

    if (type === CHAT_TYPE.HAND_HISTORY_LIST) {
      setModalState({
        showHandHistoryModal: true,
        handHistoryData: data
      })
    }
  }

  const closeHandHistoryModal = () => {
    setModalState(prevState => ({
      ...prevState,
      showHandHistoryModal: false
    }))
  }

  return {
    modalState,
    checkForModals,
    closeHandHistoryModal
  }
}