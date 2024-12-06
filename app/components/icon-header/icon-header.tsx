import React from 'react'

import { TouchableOpacity } from 'react-native'
import { Icon } from '@baazi-games/rn-icomoon'

import { IconHeaderProps } from './icon-header.props'
import { styles } from './icon-header.styles'

export const IconHeader: React.FunctionComponent<IconHeaderProps> = (props) => {
  const { icon, style, disabled, onPress, color, size, hitSlop, testID } = props || {}
  const iconName = icon?.toLowerCase()
  return (
    <TouchableOpacity
      {...props}
      hitSlop={hitSlop}
      disabled={!onPress || disabled}
      onPress={onPress}
      style={[styles.Container, style]}
      testID={testID}
    >
      {iconName ? <Icon name={iconName} size={size} color={color} /> : null}
    </TouchableOpacity>
  )
}
