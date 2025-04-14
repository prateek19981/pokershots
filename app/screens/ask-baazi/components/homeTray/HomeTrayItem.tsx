import React from 'react'
import { View, Text } from 'react-native'
import { styles } from './hometray.styles'
import { SVGS } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '@poker-shots/components'

export const HomeTrayItem = ({ item, onChatItemClick }) => (
  <CustomTouchableOpacity style={styles.tray} onPress={() => onChatItemClick(item)}>
    <Text style={styles.ItemTitle}>{item.title || item.question}</Text>
    <View style={styles.arrowContainer}>
      <SVGS.RightArrowIcon width={24} height={24} />
    </View>
  </CustomTouchableOpacity>)