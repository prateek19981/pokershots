import React from 'react'
import { View, Text } from 'react-native'
import { styles } from './hometray.styles'
import { HomeTrayItem } from './HomeTrayItem'
import { CustomTouchableOpacity } from '@poker-shots/components'

export const HomeTrayList = ({ details, title, onChatItemClick }) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    {details.map((item) => <HomeTrayItem item={item} onChatItemClick={onChatItemClick}/>)}
  </View>
)