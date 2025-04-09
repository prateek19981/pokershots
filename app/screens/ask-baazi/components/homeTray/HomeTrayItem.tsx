import React from 'react'
import { View, Text } from 'react-native'
import { styles } from './hometray.styles'
import { SVGS } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '@poker-shots/components'

export const HomeTrayItem = ({ item, onChatItemClick }) => {
  console.log('item', item)
  return (<CustomTouchableOpacity style={styles.tray} onPress={() => onChatItemClick(item)}>
    <Text>{item.title}</Text>
    <View style={styles.arrowContainer}>
      <SVGS.RightArrowIcon />
    </View>
  </CustomTouchableOpacity>)
}