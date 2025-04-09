import React, { ReactElement } from 'react'
import { Text, View } from 'react-native'
import styles from './OptionCard.styles'
import { CustomTouchableOpacity } from '@poker-shots/components'
import { SVGS } from '@poker-shots/assets'

type OptionCardProps = {
  title: string
  children: ReactElement | ReactElement[]
}

type OptionItemProps = {
  title: string
  onChatItemClick: (any) => void
  chatItemData: any
}

export const OptionItem: React.FC<OptionItemProps> = ({ title, onChatItemClick, chatItemData }) => (
  <CustomTouchableOpacity style={styles.optionItemContainer} onPress={() => onChatItemClick(chatItemData)}>
    <Text style={styles.optionItemText}>{title}</Text>
    <SVGS.RightArrowIcon />
  </CustomTouchableOpacity>
)

export const OptionCard: React.FC<OptionCardProps> = ({ children, title }) => (
  <View style={styles.optionCardContainer}>
    <Text style={styles.optionCardContainerTitle}>{title}</Text>
    <View>{children}</View>
  </View>
)
