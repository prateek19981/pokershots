import React from 'react'
import { View, Text } from 'react-native'
import { CustomTouchableOpacity } from '@poker-shots/components'
import {styles} from './web-switch.module.styles'

interface WebSwitchProps {
  toggleTextValue?: string
  value?: boolean
  onValueChange?: any
}

const WebSwitch: React.FC<WebSwitchProps> = ({
  toggleTextValue = '',
  value = false,
  onValueChange
}) => {

  const handleToggle = () => {
    const newValue = !value
    onValueChange(newValue)
  }

  const Toggle = <View style={styles.toggle} />

  return (
    <CustomTouchableOpacity style={[styles.optionButton, styles.activeButton]} onPress={handleToggle}>
      {!value && Toggle}
      <Text
        style={[
          styles.optionText,
          styles.activeText
        ]}
      >
        {toggleTextValue}
      </Text>
      {value && Toggle}
    </CustomTouchableOpacity>
  )
}

export default WebSwitch
