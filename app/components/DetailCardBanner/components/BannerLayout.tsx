import React from 'react'
import { View, Image } from 'react-native'
import { styles } from '../detail-card-banner.style'
import { getImage } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { CustomImage } from '../../custom-image'

export const BannerLayout = ({ children, image, onPress }) => (
  <CustomTouchableOpacity style={styles.BannerContainer} onPress={onPress}>
    <Image source={getImage('banner_decorator')} style={styles.BannerDecoratorImage} />
    <View style={styles.BannerContentContainer}>
      {children}
      <View style={styles.BannerImageContainer}>
        <CustomImage source={image} style={styles.BannerImage} />
      </View>
    </View>
  </CustomTouchableOpacity>
)
