import React, { ReactElement } from 'react'
import { Text, View } from 'react-native'
import styles from './OptionCard.styles'
import { CustomImage, CustomTouchableOpacity } from '@poker-shots/components'
import { getImage, SVGS } from '@poker-shots/assets'

type OptionCardProps = {
  title: string
  children: ReactElement | ReactElement[]
}

type OptionItemProps = {
  title: string
  onChatItemClick: (any) => void
  chatItemData: any
  cardDetails?: any
  index?: number
  totalItems?: number
}

export const OptionItem: React.FC<OptionItemProps> = ({ title, onChatItemClick, chatItemData, cardDetails, index, totalItems}) => {
  const isInternalTag = cardDetails?.is_internal
  const isFirstItem = index === 0
  const inLastItem = index === totalItems - 1
  return (
    <CustomTouchableOpacity style={[styles.optionItemContainer, isFirstItem && styles.FirstItem, inLastItem && styles.LastItem]} onPress={() => onChatItemClick(chatItemData)}>
      <View style={styles.OptionContainer}>
        <CustomImage source={getImage(!isInternalTag ? 'tag_icon' : 'pb_logo')} resizeMode="contain" style={styles.TagIcon} />
        <Text style={styles.optionItemText}>{title}</Text>
      </View>
      <SVGS.RightArrowIcon />
    </CustomTouchableOpacity>
  )}

export const OptionCard: React.FC<OptionCardProps> = ({ children, title }) => (
  <View style={styles.optionCardContainer}>
    <Text style={styles.optionCardContainerTitle}>{title}</Text>
    <View>{children}</View>
  </View>
)
