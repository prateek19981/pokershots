import React from 'react'
import { View, Text, Image, StyleProp, TextStyle, ImageStyle } from 'react-native'
import { styles } from './detail-card-banner.style'
import Icon from '@expo/vector-icons/EvilIcons'
import { CustomImage, CustomImageSource } from '../custom-image'
import { colors } from '@poker-shots/theme'
import { getImage } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

interface IDetailCardBannerProps {
  bannerTitle?: string
  bannerSubTitle?: string
  bannerImage?: CustomImageSource
  showCheckoutButtonInBanner?: boolean
  customBannerTitleStyle?: StyleProp<TextStyle>
  customBannerSubTitleStyle?: StyleProp<TextStyle>
  customBannerImageStyle?: StyleProp<ImageStyle>
  onPressBanner?: () => void
}
export const DetailCardBanner: React.FC<IDetailCardBannerProps> = (props) => {
  const {
    bannerTitle,
    bannerSubTitle,
    bannerImage,
    showCheckoutButtonInBanner = false,
    customBannerTitleStyle,
    customBannerSubTitleStyle,
    customBannerImageStyle,
    customBannerContainerHeight,
    onPressBanner
  } = props
  return (
    <View style={styles.BannerContainer}>
      <Image source={getImage('banner_decorator')} style={styles.BannerDecoratorImage} />
      <View style={styles.BannerContentContainer}>
        <View style={styles.BannerContent}>
          <View>
            <Text style={[styles.BannerTitle, customBannerTitleStyle]}>{bannerTitle}</Text>
            <Text style={[styles.BannerSubTitle, customBannerSubTitleStyle]}>{bannerSubTitle}</Text>
          </View>
          {showCheckoutButtonInBanner && (
            <CustomTouchableOpacity style={styles.BannerButton} onPress={onPressBanner}>
              <Text style={styles.ButtonText}>Checkout</Text>
              <View style={styles.Navigate}>
                <Icon name={'chevron-right'} size={20} style={styles.CheckoutIcon} color={colors.palette.blue04} />
              </View>
            </CustomTouchableOpacity>
          )}
        </View>
        <CustomImage source={bannerImage} style={[styles.BannerImage, customBannerImageStyle]} />
      </View>
    </View>
  )
}
