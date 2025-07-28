import React from 'react'
import { View, Image } from 'react-native'
import { styles } from '../detail-card-banner.style'
import classes from '../detail-card-banner.module.css'
import { getImage } from '@poker-shots/assets'

interface Props {
  children: React.ReactNode
  height?: string | number
}

export const BannerLayout: React.FC<Props> = ({ children, height = '45%' }) => (
  <View style={[{ $$css: true, _: classes.BannerContainer }, { height }]}>
    <Image source={getImage('banner_decorator')} style={styles.BannerDecoratorImage} />
    {children}
  </View>
)
