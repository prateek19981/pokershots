import React from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'
import { styles } from './detail-card-banner.style'
import Icon from '@expo/vector-icons/EvilIcons'
import { CustomImage, CustomImageSource } from '../custom-image'
import { colors } from '@poker-shots/theme'
import { getImage } from '@poker-shots/assets'

interface IDetailCardBannerProps {
  bannerTitle?: string
  bannerSubTitle?: string
  bannerImage?: CustomImageSource
}
export const DetailCardBanner: React.FC<IDetailCardBannerProps> = (props) => {
  const { bannerTitle, bannerSubTitle, bannerImage } = props
  return (
    <View style={styles.bannerBox}>
      <Image
        source={getImage('banner_decorator')} // Replace with your image URL or local image
        style={styles.image}
      />
      <View style={styles.banner}>
        <View style={styles.bannerContent}>
          <View>
            <Text style={styles.bannerTitle}>{bannerTitle}</Text>
            <Text style={styles.bannerSubTitle}>{bannerSubTitle}</Text>
          </View>
          <TouchableOpacity style={styles.bannerButton}>
            <Text>Checkout</Text>
            <View style={styles.navigate}>
              <Icon name={'chevron-right'} size={20} color={colors.palette.black} />
            </View>
          </TouchableOpacity>
        </View>
        <View>
          <CustomImage style={styles.bannerImage} source={bannerImage} />
        </View>
      </View>
    </View>
  )
}
