import React from 'react'
import { View, Text } from 'react-native'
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
}

export const VerticalItemInfo: React.FC<VerticalItemInfoProps> = ({
  image,
  icon,
  information = '',
  subInformation = '',
  label = '',
  primaryColor,
  secondaryColor
}) => (
  <View style={styles.Container}>
    <View style={[styles.IconContainer, { backgroundColor: secondaryColor }]}>
      {image ? <CustomImage source={image} style={styles.Icon} /> : icon}
    </View>
    <View style={styles.InformationContainer}>
      <View style={styles.InformationWrapper}>
        <Text style={[styles.Information, { color: primaryColor }]}>
          {information}
        </Text>
        {subInformation && (
          <Text style={[styles.SubInformation, { color: primaryColor }]}>
            {' '}
            {subInformation}
          </Text>
        )}
      </View>
      {label && <Text style={styles.Label}>{label}</Text>}
    </View>
  </View>
)