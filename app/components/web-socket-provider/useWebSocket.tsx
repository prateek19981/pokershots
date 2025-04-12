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
  const token =
    'eyJhbGciOiJSUzI1NiIsImtpZCI6IjcxMTE1MjM1YTZjNjE0NTRlZmRlZGM0NWE3N2U0MzUxMzY3ZWViZTAiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiU2hyZXlhbTk4IiwiY3N0X3VpZCI6IjgwNDQwMiIsImNzdF9wYXJ0bmVyX2lkIjoxMDAwMSwiY3N0X3NmIjo0LCJjc3RfYXV0aF90eXBlIjoibG9naW4iLCJjc3RfZF9pZCI6IjU3NjQwOHAxNzM0NDI0NzI5NDgzIiwiY3N0X3VuYW1lIjoiU2hyZXlhbTk4IiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL3Bva2VyYmFhemktMjlmNmIiLCJhdWQiOiJwb2tlcmJhYXppLTI5ZjZiIiwiYXV0aF90aW1lIjoxNzM0NDI0NzM0LCJ1c2VyX2lkIjoiODA0NDAyIiwic3ViIjoiODA0NDAyIiwiaWF0IjoxNzQ0NDczMTY5LCJleHAiOjE3NDQ0NzY3NjksImVtYWlsIjoidHlhZ2lzaHJpeWFtOTlAZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBob25lX251bWJlciI6Iis5MTczNzI5MzAwNjQiLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7ImVtYWlsIjpbInR5YWdpc2hyaXlhbTk5QGdtYWlsLmNvbSJdLCJwaG9uZSI6WyIrOTE3MzcyOTMwMDY0Il19LCJzaWduX2luX3Byb3ZpZGVyIjoiY3VzdG9tIn19.BsgJmGkDBaz77RbJahznr4ewSwwuEKs4LK8NkWHq00e-boqzFn1R09_CbowKX6m_GvMR3MtxPrrRSe8z8b-KezeOu_WcNl1B7w0EUV-FePVILJ0kZQGxQ3uB5S6GlBgM6wkKASf_hg70oDOjomHhXDXyRrDha7xBQGlbNQO2z6TpTVn8BJkAL6l9zOom0_eLdT9ndqnFLrU-ooO3Yj435fyCbKTH6n11DVIkzOcwR_w6nPQBeghJYznXJ-YYrGSj7ngbsSIipoDSvnwRT9OGCNZ7d-eLiSNwznlHj4uU23QlDWSwEvEDEB_tn19VD2__1FbXrKZpYhRy6Q9Y1U8wNA'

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
