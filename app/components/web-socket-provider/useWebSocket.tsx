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
  // const token = getIsWeb() ? localStorage.getItem('authToken') : ApiService.getInstance().getAuthToken().split(' ')[1]
  const token = 'eyJhbGciOiJSUzI1NiIsImtpZCI6IjcxMTE1MjM1YTZjNjE0NTRlZmRlZGM0NWE3N2U0MzUxMzY3ZWViZTAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiU2hyZXlhbTk4IiwiY3N0X3VpZCI6IjgwNDQwMiIsImNzdF9wYXJ0bmVyX2lkIjoxMDAwMSwiY3N0X3NmIjo0LCJjc3RfYXV0aF90eXBlIjoibG9naW4iLCJjc3RfZF9pZCI6IjFmMWM0ZmIzOGU4MzcwZWUiLCJjc3RfdW5hbWUiOiJTaHJleWFtOTgiLCJjc3RfZm5hbWUiOiJTaHJpeWFtIiwiY3N0X2xuYW1lIjoiVHlhZ2kiLCJpc3MiOiJodHRwczovL3NlY3VyZXRva2VuLmdvb2dsZS5jb20vcG9rZXJiYWF6aS0yOWY2YiIsImF1ZCI6InBva2VyYmFhemktMjlmNmIiLCJhdXRoX3RpbWUiOjE3NDQyMDE2MjQsInVzZXJfaWQiOiI4MDQ0MDIiLCJzdWIiOiI4MDQ0MDIiLCJpYXQiOjE3NDQzNzcxODIsImV4cCI6MTc0NDM4MDc4MiwiZW1haWwiOiJ0eWFnaXNocml5YW05OUBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGhvbmVfbnVtYmVyIjoiKzkxNzM3MjkzMDA2NCIsImZpcmViYXNlIjp7ImlkZW50aXRpZXMiOnsiZW1haWwiOlsidHlhZ2lzaHJpeWFtOTlAZ21haWwuY29tIl0sInBob25lIjpbIis5MTczNzI5MzAwNjQiXX0sInNpZ25faW5fcHJvdmlkZXIiOiJjdXN0b20ifX0.RGTCvxRqk6LjfMIMGJy9aEONMpDm3hGSmX81FIOTrM5q_plRJoAkFP7i5RI6QpAuTA6ZeEzra6gz-4e4fCKmlsuK9j67lAt_JNIn6My9akOaz-kuKnEZ7UKsXi9XPx0x3wz6K8r8l6LsoAHt1n7Lg3SNHEHmwWnkoqfUwUyizkiXTRyVDpZr24wT1NXf3E9Wc9t9iZSnaA2qm4syb7AlQRtG5DUvDkf3NOFBIQOOC-PPA-tUETczIMD-HpImxWgOG2w2QMQaJp5HvI8e0R7d2ihwJiWYdeQLvR_nsDgLwzB8fxg-C04fww8HcSJQzeDUTCOKug-qJTTaMYwsxzJTvg'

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