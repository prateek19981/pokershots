import React, { FC, useEffect, useState } from 'react'
import { View, TextInput, Keyboard, Text } from 'react-native'
import { styles } from './ask-me-anything.styles'
import { colors } from '@poker-shots/theme'
import { SVGS } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '@poker-shots/components'
import { createGAEvent, GA_EVENT_NAMES } from '../../../../utils/ga-events'

interface AskMeAnythingProps {
  onAskAnything: (message: string) => void
}

export const AskMeAnything: FC<AskMeAnythingProps> = ({ onAskAnything }) => {
  const [askInput, setAskInput] = useState<string>('')
  const [isInputFocused, setIsInputFocused] = useState<boolean>(false)
  const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false)
  const fillColor = askInput.length === 0 ? colors.palette.greyE9E : colors.palette.blue04
  const fillInnerColor = askInput.length === 0 ? colors.palette.greyA6A : colors.palette.white

  const askAnything = () => {
    createGAEvent(GA_EVENT_NAMES.ASK_ME_ANYTHING_SEND_CLICKED, { senseiQuery: askInput, screenName: 'AskBaaziScreen' })
    const data = {
      onSelectionProps: {
        data: askInput,
        display_type: 'TEXT'
      }
    }
    Keyboard.dismiss()
    onAskAnything(data)
    setAskInput('')
  }

  useEffect(() => {
    const handleKeyboardShow = (e: KeyboardEvent) => setIsKeyboardVisible(true)
    const handleKeyboardHide = (e: KeyboardEvent) => setIsKeyboardVisible(false)

    const showSubscription = Keyboard.addListener('keyboardDidShow', handleKeyboardShow)
    const hideSubscription = Keyboard.addListener('keyboardDidHide', handleKeyboardHide)

    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])

  return (
    <>
      <View style={styles.Container}>
        <View style={[styles.InputContainer, { borderColor: !isInputFocused ? colors.palette.greyE9E : colors.palette.blue04 }]}>
          <TextInput
            style={styles.QueryContainer}
            placeholder="Ask me anything"
            placeholderTextColor={colors.palette.greyA6A}
            value={askInput}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
            onChangeText={setAskInput}
          />
          <CustomTouchableOpacity onPress={askAnything} disabled={askInput.length === 0}>
            <SVGS.SendIcon fill={fillColor} fillInner={fillInnerColor} />
          </CustomTouchableOpacity>
        </View>
        {!isKeyboardVisible && <Text style={styles.VerifyText}>Sensei might make mistakes. Please verify important information</Text>}
      </View>
    </>
  )
}
