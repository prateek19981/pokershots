import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Centrifuge, Subscription } from 'centrifuge'
import axios from 'axios'
import { measure } from 'react-native-reanimated'
import { Text } from 'react-native-svg'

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
  channel: string
  userId: string
  handId: string
  modelType: string
  children: React.ReactNode
}

export const WebSocketProvider: React.FC<WebSocketProviderProps> = ({
  token,
  channel,
  userId,
  handId,
  modelType,
  children
}) => {
  const [messages, setMessages] = useState<string[]>([])
  const msgRef = useRef('')
  const [isConnected, setIsConnected] = useState<boolean>(false)
  const centrifugeClientRef = useRef<Centrifuge | null>(null)
  const subscriptionRef = useRef<Subscription | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [isLoading, setIsLoading] = useState(true)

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

  // Function to handle the axios streaming call

  // WebSocket logic
  useEffect(() => {
    if (!token || !channel) return

    cleanupConnection()

    const centrifuge = new Centrifuge('wss://centrifugo.pokerbaazi.com/connection/websocket')
    centrifugeClientRef.current = centrifuge
    centrifuge.setToken(token)

    const subscription = centrifuge.newSubscription(channel)
    subscriptionRef.current = subscription

    subscription.on('publication', (ctx) => {
      if (ctx.data?.content) {
        //setMessages((prev) => [...prev, ctx.data.content])
        console.log('published___', ctx.data)
        setIsLoading(true)
        msgRef.current += ctx.data.content

        // Reset the timeout each time a message is received
        // if (timeoutRef.current) clearTimeout(timeoutRef.current){
        //   timeoutRef.current = setTimeout(cleanupConnection, 30000)

        // }
        setTimeout( () => {
          const msg = msgRef.current
          msgRef.current = ''
          setMessages((prevMessages) => { setIsLoading(false); return [...prevMessages, ...msg]})

        }, 5)

      }
    })

    subscription.on('error', (err) => {
      console.error('Subscription error:', err)
    })

    subscription.subscribe()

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
  }, [token, channel])

  // useEffect(() => {
  //   handleStreamRequest()
  // }, [])

  return (
    <WebSocketContext.Provider value={{ messages, isConnected, setMessages, isLoading }}>
      {children}
    </WebSocketContext.Provider>
  )
}

// Custom hook to use WebSocket context
export const useWebSocket = (): WebSocketContextType => {
  const context = useContext(WebSocketContext)
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider')
  }
  return context
}