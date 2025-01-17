import React from 'react'
import { Icon } from '@baazi-games/rn-icomoon'

import { IconHeaderProps } from './icon-header.props'
import { styles } from './icon-header.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

export const IconHeader: React.FunctionComponent<IconHeaderProps> = (props) => {
  const { icon, style, disabled, onPress, color, size, hitSlop, testID } = props || {}
  const iconName = icon?.toLowerCase()
  return (
    <CustomTouchableOpacity
      {...props}
      hitSlop={hitSlop}
      disabled={!onPress || disabled}
      onPress={onPress}
      style={[styles.Container, style]}
      testID={testID}
    >
      {iconName ? <Icon name={iconName} size={size} color={color} /> : null}
    </CustomTouchableOpacity>
  )
}
