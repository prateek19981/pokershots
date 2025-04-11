import { useEffect, useState } from 'react'
import Markdown from 'react-native-markdown-display'
import PulsatingDot from '../../hand-info/components/chat-loading/chat-loading'
import MessageBubble from '../components/MessageBubble'

export const MarkdownMessageWithDot = ({ data, sender }) => {
  const [showPulsatingDot, setShowPulsatingDot] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPulsatingDot(false)
    }, 7000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <MessageBubble sender={sender}>
      <>
        <Markdown>{data}</Markdown>
        {showPulsatingDot && <PulsatingDot />}
      </>
    </MessageBubble>
  )
}
