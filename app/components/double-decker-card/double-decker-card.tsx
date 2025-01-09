import React from 'react'
import { styles } from './double-decker-card.styles'
import { TouchableOpacity, View, ViewStyle } from 'react-native'

interface DoubleDeckerCardProps {
  mainInfoComponent: React.ReactElement
  topContainerComponent?: React.ReactElement
  customStyles?: ViewStyle
  onPress?: () => void
  testId?: string
  mainInfoStyles?: ViewStyle
}

//TODO : Add Custom Pressable

export const DoubleDeckerCard: React.FC<DoubleDeckerCardProps> = ({
  mainInfoComponent,
  topContainerComponent,
  customStyles,
  onPress,
  testId,
  mainInfoStyles
}) => (
  <TouchableOpacity
    activeOpacity={0.7}
    style={[styles.CardViewContainer, !!customStyles && customStyles]}
    disabled={!onPress}
    onPress={onPress}
  >
    {!!topContainerComponent && topContainerComponent}
    <View style={[styles.MainInfoContainer, mainInfoStyles ? mainInfoStyles : {}]}>{mainInfoComponent}</View>
  </TouchableOpacity>
)
