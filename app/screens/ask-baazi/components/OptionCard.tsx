import React, { ReactElement } from 'react'
import { TouchableOpacity, Text, View } from 'react-native'
import styles from './OptionCard.styles'

type OptionCardProps = {
  title: string
  children: ReactElement | ReactElement[]
};

type OptionItemProps = {
  title: string
  onPress: () => void
};

export const OptionItem: React.FC<OptionItemProps> = ({ title, onPress }) => (
  <TouchableOpacity style={styles.optionItemContainer} onPress={onPress}>
    <Text style={styles.optionItemText}>{title}</Text>
  </TouchableOpacity>
)

export const OptionCard: React.FC<OptionCardProps> = ({ children, title }) => (<View style={styles.optionCardContainer}><Text style={styles.optionCardContainerTitle}>{title}</Text><View>{children}</View></View>)
