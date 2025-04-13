import React, { useEffect, useRef, useState } from 'react'
import { Centrifuge, Subscription } from 'centrifuge'
import { WEBSOCKET_URL } from '@poker-shots/constants'
import { getIsWeb } from '@poker-shots/utils'
import { ApiService } from '@baazi-games/js-api-services'

// Define the return type for our custom hook
interface UseWebSocketReturn {
  messages: string[]
  isConnected: boolean
  setMessages: React.Dispatch<React.SetStateAction<string[]>>
  isLoadingMessages: boolean
}

/**
 * Custom hook for WebSocket functionality
 * @param userId - User ID for the WebSocket channel
 * @returns WebSocket state and functions
 */
export const useWebSocket = (userId = ''): UseWebSocketReturn => {
  const [messages, setMessages] = useState<string[]>([])
  const msgRef = useRef('')
  const [isConnected, setIsConnected] = useState<boolean>(false)
  const centrifugeClientRef = useRef<Centrifuge | null>(null)
  const subscriptionRef = useRef<Subscription | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [isLoadingMessages, setIsLoadingMessages] = useState(true)
  const channelRef = useRef<string>('')
  const connectionAttemptInProgressRef = useRef<boolean>(false)
  const token = getIsWeb() ? localStorage.getItem('authToken') : ApiService.getInstance().getAuthToken().split(' ')[1]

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
          console.log('published___', ctx.data)
          msgRef.current += ctx.data.content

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
        console.log('Connected to Centrifuge')
        setIsConnected(true)
        connectionAttemptInProgressRef.current = false
      })

      centrifuge.on('disconnected', (ctx) => {
        console.log(`Disconnected: ${ctx.reason}`)
        setIsConnected(false)

        // Auto-reconnect after 3 seconds
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }

        timeoutRef.current = setTimeout(() => {
          console.log('Attempting to reconnect...')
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
    isLoadingMessages
  }
}
