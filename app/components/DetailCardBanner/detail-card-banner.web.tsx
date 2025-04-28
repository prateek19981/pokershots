import React from 'react'
import { View, Text, Image, StyleProp, TextStyle, ImageStyle } from 'react-native'
import { styles } from './detail-card-banner.style'
import Icon from '@expo/vector-icons/EvilIcons'
import { CustomImage, CustomImageSource } from '../custom-image'
import { colors } from '@poker-shots/theme'
import { getImage } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import classes from './detail-card-banner.module.css'

interface IDetailCardBannerProps {
  bannerTitle?: string
  bannerSubTitle?: string
  bannerImage?: CustomImageSource
  showCheckoutButtonInBanner?: boolean
  customBannerTitleStyle?: StyleProp<TextStyle>
  customBannerSubTitleStyle?: StyleProp<TextStyle>
  customBannerImageStyle?: StyleProp<ImageStyle>
  onPressBanner?: any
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
    customBannerContainerHeight = '45%',
    customBannerContent = {},
    onPressBanner = () => {},
    isTournament = false
  } = props
  return (
    <CustomTouchableOpacity
      style={[{ $$css: true, _: classes.BannerContainer }, { height: customBannerContainerHeight }]}
      onPress={onPressBanner}
    >
      <Image source={getImage('splash_icon')} style={styles.BannerDecoratorImage} />
      <View
        style={[
          styles.BannerContentContainer,
          { $$css: true, _: !isTournament ? classes.BannerContentContainer : classes.BannerContentContainerTournament }
        ]}
      >
        <View style={[styles.BannerContent, { $$css: true, _: classes.BannerContent }, customBannerContent]}>
          {!isTournament ? (
            <View>
              <Text style={[styles.BannerTitle, customBannerTitleStyle]}>{bannerTitle}</Text>
              <Text style={[styles.BannerSubTitle, customBannerSubTitleStyle]}>{bannerSubTitle}</Text>
            </View>
          ) : (
            <View style={{ paddingVertical: 32 }}>
              <Text style={[styles.BannerSubTitle, customBannerSubTitleStyle]}>Best Tournament</Text>
              <Text style={[styles.BannerTitle, customBannerTitleStyle]}>ITM Main Event</Text>
            </View>
          )}
          {!isTournament && (
            <CustomTouchableOpacity style={[{ $$css: true, _: classes.BannerButton }, styles.BannerButton]} onPress={onPressBanner}>
              <Text style={styles.ButtonText}>View Details</Text>
              <View style={styles.Navigate}>
                <Icon name={'chevron-right'} size={20} style={styles.CheckoutIcon} color={colors.palette.blue04} />
              </View>
            </CustomTouchableOpacity>
          )}
        </View>
        <CustomImage source={bannerImage} style={[styles.BannerImage, customBannerImageStyle]} />
      </View>
    </CustomTouchableOpacity>
  )
}
