import { useEffect, useState } from 'react'
import Markdown from 'react-native-markdown-display'
import PulsatingDot from '../../hand-info/components/chat-loading/chat-loading'
import MessageBubble from '../components/MessageBubble'

export const MarkdownMessageWithDot = ({ data, sender, extraProps = {} }) => {
  const { shouldShowPulsatingDot = false } = extraProps
  const [showPulsatingDot, setShowPulsatingDot] = useState(shouldShowPulsatingDot)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPulsatingDot(false)
    }, 7000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <MessageBubble sender={sender} shouldAddMinWidth={extraProps.shouldAddMinWidth}>
      <>
        <Markdown>{data}</Markdown>
        {showPulsatingDot && <PulsatingDot />}
      </>
    </MessageBubble>
  )
}
