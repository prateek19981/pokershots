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
  const token =
    'eyJhbGciOiJSUzI1NiIsImtpZCI6IjJiN2JhZmIyZjEwY2FlMmIxZjA3ZjM4MTZjNTQyMmJlY2NhNWMyMjMiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiU2hyZXlhbTk4IiwiY3N0X3VpZCI6IjgwNDQwMiIsImNzdF9wYXJ0bmVyX2lkIjoxMDAwMSwiY3N0X3NmIjo0LCJjc3RfYXV0aF90eXBlIjoibG9naW4iLCJjc3RfZF9pZCI6IjU3NjQwOHAxNzM0NDI0NzI5NDgzIiwiY3N0X3VuYW1lIjoiU2hyZXlhbTk4IiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL3Bva2VyYmFhemktMjlmNmIiLCJhdWQiOiJwb2tlcmJhYXppLTI5ZjZiIiwiYXV0aF90aW1lIjoxNzM0NDI0NzM0LCJ1c2VyX2lkIjoiODA0NDAyIiwic3ViIjoiODA0NDAyIiwiaWF0IjoxNzU0OTQ4OTk4LCJleHAiOjE3NTQ5NTI1OTgsImVtYWlsIjoidHlhZ2lzaHJpeWFtOTlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6Iis5MTczNzI5MzAwNjQiLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7ImVtYWlsIjpbInR5YWdpc2hyaXlhbTk5QGdtYWlsLmNvbSJdLCJwaG9uZSI6WyIrOTE3MzcyOTMwMDY0Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.BInluGj6sGvR20DkvYDTGIseJ7DrMLiL-ExzlMQXsEgUgDwvCh9UgT-jFcYn9w6WRaJXicim89zoIF2NV3BUg_HdYMDFHY26q4Z3i903WWbD4GYNrvvfhmJ0ZYRR3pO4VKh-XIOWnOs_3ko_gs1QXctns705Hil9OAbfP_DSCu2OgHFv6I5CCrHr7Gk7sXqXyFaeyBiyzldlnJFtSjYdGcPlaHZNGcSO0i3u5xmaRTBiSYokJ1E8mvUzhBe1vzbGsRWe6Ka6RNxXTRJ-rN83W9XdQCOahu45oz9cHXJ8WL5tz6ULE9jdelRKLQDc9ArF-uqBB143XLilLIRbg8isAQ'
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
