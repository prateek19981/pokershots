import React, { useEffect, useRef, useState } from 'react'
import { Centrifuge, Subscription } from 'centrifuge'
import { WEBSOCKET_URL } from '@poker-shots/constants'
import { getToken } from '@poker-shots/utils'

// Define the return type for our custom hook
interface UseWebSocketReturn {
  messages: string[]
  isConnected: boolean
  setMessages: React.Dispatch<React.SetStateAction<string[]>>
  isLoadingMessages: boolean
  isStreaming: boolean
}

/**
 * Custom hook for WebSocket functionality
 * @param userId - User ID for the WebSocket channel
 * @returns WebSocket state and functions
 */
export const useWebSocket = (userId = ''): UseWebSocketReturn => {
  const [messages, setMessages] = useState<string[]>([])
  const msgRef = useRef('')
  const [isStreaming, setIsStreaming] = useState<boolean>(false)
  const [isConnected, setIsConnected] = useState<boolean>(false)
  const centrifugeClientRef = useRef<Centrifuge | null>(null)
  const streamingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const subscriptionRef = useRef<Subscription | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [isLoadingMessages, setIsLoadingMessages] = useState(true)
  const channelRef = useRef<string>('')
  const connectionAttemptInProgressRef = useRef<boolean>(false)
  const token = getToken()
  // Set the channel reference when userId changes
  useEffect(() => {
    if (userId) {
      channelRef.current = `common:testgpt#${userId}`
    }
  }, [userId])

  useEffect(() => {
    // Return early if essential data is missing
    if (!token || !channelRef.current) {
      return
    }

    // If there's no existing connection and no connection attempt in progress
    if (!centrifugeClientRef.current && !connectionAttemptInProgressRef.current) {
      connectionAttemptInProgressRef.current = true

      const centrifuge = new Centrifuge(WEBSOCKET_URL)
      centrifugeClientRef.current = centrifuge
      centrifuge.setToken(token)

      const subscription = centrifuge.newSubscription(channelRef.current)
      subscriptionRef.current = subscription

      subscription.on('publication', (ctx) => {
        if (ctx.data?.content) {
          setIsStreaming(true)
          msgRef.current += ctx.data.content

          // Clear old timeout and set a new one to detect streaming end
          if (streamingTimeoutRef.current) {
            clearTimeout(streamingTimeoutRef.current)
          }import React, { useEffect } from 'react'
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

          streamingTimeoutRef.current = setTimeout(() => {
            setIsStreaming(false)
          }, 1000) // adjust the delay if needed

          setTimeout(() => {
            const msg = msgRef.current
            msgRef.current = ''
            setMessages((prevMessages) => [...prevMessages, ...msg])
            setIsLoadingMessages(false)
          }, 5)
        }
      })

      subscription.on('error', (err) => {
        console.error('Subscription error:', err)
      })

      subscriptionRef.current.subscribe()

      centrifuge.on('connected', () => {
        setIsConnected(true)
        connectionAttemptInProgressRef.current = false
      })

      centrifuge.on('disconnected', (ctx) => {
        setIsConnected(false)

        // Auto-reconnect after 3 seconds
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }

        timeoutRef.current = setTimeout(() => {
          if (centrifugeClientRef.current && !connectionAttemptInProgressRef.current) {
            connectionAttemptInProgressRef.current = true
            centrifugeClientRef.current.connect()
          }
        }, 3000)
      })

      // Initial connection
      centrifuge.connect()
    }

    // Clean up function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      if (centrifugeClientRef.current) {
        centrifugeClientRef.current.disconnect()
        centrifugeClientRef.current = null
      }

      if (subscriptionRef.current) {
        subscriptionRef.current.unsubscribe()
        subscriptionRef.current = null
      }

      connectionAttemptInProgressRef.current = false
    }
  }, [token, channelRef.current, userId])

  return {
    messages,
    isConnected,
    setMessages,
    isLoadingMessages,
    isStreaming
  }
}
