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
  onPress: () => void
}

export const OptionItem: React.FC<OptionItemProps> = ({ title, onPress }) => (
  <CustomTouchableOpacity style={styles.optionItemContainer} onPress={onPress}>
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
