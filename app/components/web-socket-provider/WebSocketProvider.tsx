import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Centrifuge, Subscription } from 'centrifuge'
import axios from 'axios'
import { measure } from 'react-native-reanimated'
import { Text } from 'react-native-svg'
import { WEBSOCKET_URL } from '@poker-shots/constants'
import { AppConfig } from '@poker-shots/services'
import { getIsWeb } from '@poker-shots/utils'
import { API_TOKEN } from '../../config/token'

// Define WebSocket context data type
interface WebSocketContextType {
  messages: string[]
  isConnected: boolean
}

// Create Context with default empty values
const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined)

// Define Props for WebSocketProvider
interface WebSocketProviderProps {
  token: string
  modelType: string
  children: React.ReactNode
}

let isChannelCreated = false
export const WebSocketProvider: React.FC<WebSocketProviderProps> = ({
  userId = '',
  children
}) => {
  const [messages, setMessages] = useState<string[]>([])
  const msgRef = useRef('')
  const [isConnected, setIsConnected] = useState<boolean>(false)
  const centrifugeClientRef = useRef<Centrifuge | null>(null)
  const subscriptionRef = useRef<Subscription | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [isLoadingMessages, setIsLoadingMessages] = useState(true)
  const channelRef = useRef()
  const token = getIsWeb() ? (localStorage.getItem('authToken')) : API_TOKEN

  console.log('token in provider', token)

  useEffect(() => {
    if (userId)
    {
      console.log('userid in websocket', userId)
      channelRef.current = `common:testgpt#${userId}`

    }

  }, [userId])

  // Function to clean up WebSocket connection
  const cleanupConnection = () => {
    console.log('Cleaning up WebSocket connection')

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }

    if (subscriptionRef.current) {
      subscriptionRef.current.unsubscribe()
      subscriptionRef.current = null
    }

    if (centrifugeClientRef.current) {
      centrifugeClientRef.current.disconnect()
      centrifugeClientRef.current = null
    }

    setIsConnected(false)
  }

  // WebSocket logic
  useEffect(() => {
    if (!token || !channelRef.current || isChannelCreated) {
      return

    }
    cleanupConnection()
    isChannelCreated = true

    const centrifuge = new Centrifuge(WEBSOCKET_URL)
    centrifugeClientRef.current = centrifuge
    centrifuge.setToken(token)

    const subscription = centrifuge.newSubscription(channelRef.current)
    subscriptionRef.current = subscription

    subscription.on('publication', (ctx) => {
      if (ctx.data?.content) {
        //setMessages((prev) => [...prev, ctx.data.content])
        console.log('published___', ctx.data)
        setIsLoadingMessages(true)
        msgRef.current += ctx.data.content

        setTimeout( () => {
          const msg = msgRef.current
          msgRef.current = ''
          setMessages((prevMessages) => { setIsLoadingMessages(false); return [...prevMessages, ...msg]})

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
    })

    centrifuge.on('disconnected', (ctx) => {
      console.log(`Disconnected: ${ctx.reason}`)
      setIsConnected(false)

      // Auto-reconnect after 3 seconds
      setTimeout(() => {
        console.log('Attempting to reconnect...')
        centrifuge.connect()
      }, 3000)
    })

    centrifuge.connect()

    return cleanupConnection
  }, [token, channelRef.current, userId])

  return (
    <WebSocketContext.Provider value={{ messages, isConnected, setMessages, isLoadingMessages }}>
      {children}
    </WebSocketContext.Provider>
  )
}

export const useWebSocket = (): WebSocketContextType => {
  const context = useContext(WebSocketContext)
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider')
  }
  return context
}