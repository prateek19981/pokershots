import React from 'react'
import { View, Text, TextStyle } from 'react-native'
import { styles } from './vertical-item-info.styles'
import { CustomImage, CustomImageSource } from '../custom-image'

interface VerticalItemInfoProps {
  image?: CustomImageSource | string
  icon?: React.ReactNode
  information: string
  subInformation?: string
  label?: string
  primaryColor?: string
  secondaryColor?: string
  labelStyle?: TextStyle
}

export const VerticalItemInfo: React.FC<VerticalItemInfoProps> = ({
  image,
  icon,
  information = '',
  subInformation = '',
  label = '',
  primaryColor,
  secondaryColor,
  labelStyle
}) => (
  <View style={styles.Container}>
    <View style={[styles.IconContainer, { backgroundColor: secondaryColor }]}>
      {image ? <CustomImage source={image} style={styles.Icon} /> : icon}
    </View>
    <View style={styles.InformationContainer}>
      <View style={styles.InformationWrapper}>
        <Text style={[styles.Information, { color: primaryColor }]}>
          {information}
          {subInformation ? ` ${subInformation}` : ''}
        </Text>
      </View>
      {label ? <Text style={labelStyle || styles.Label}>{label}</Text> : null}
    </View>
  </View>
)