import React from 'react'
import { View, Text, ImageBackground } from 'react-native'
import Icon from '@expo/vector-icons/EvilIcons'
import { styles } from '../detail-card-banner.style'
import { PaginationDots } from './PaginationDots.web'
import { colors } from '@poker-shots/theme'
import classes from '../detail-card-banner.module.css'
import { CustomImage, CustomImageSource } from '../../custom-image'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'

interface Props {
  bannerTitle?: string
  bannerImage?: CustomImageSource
  customBannerTitleStyle?: any
  onPressBanner?: () => void
  currentIndex: number
  totalBanners: number
  onPrevBanner?: () => void
  onNextBanner?: () => void
  customBannerContent?: any
  isCurrentBannerSplash?: boolean
}

export const RegularContent: React.FC<Props> = ({
  bannerTitle,
  bannerImage,
  customBannerTitleStyle,
  onPressBanner,
  currentIndex,
  totalBanners,
  onPrevBanner,
  onNextBanner,
  customBannerContent,
  isCurrentBannerSplash = false
}) => (
  <View style={[styles.BannerContentContainer, { $$css: true, _: classes.BannerContentContainer }]}>
    <View
      style={[
        styles.BannerContent,
        { $$css: true, _: classes.BannerContentWeb },
        customBannerContent,
        isCurrentBannerSplash && { $$css: true, _: classes.megaSplashStyle }
      ]}
    >
      <View>
        <Text style={[styles.BannerTitle, customBannerTitleStyle]}>{bannerTitle}</Text>
      </View>
      <CustomTouchableOpacity style={[{ $$css: true, _: classes.BannerButton }, styles.BannerButton]} onPress={onPressBanner}>
        <Text style={styles.ButtonText}>View Details</Text>
        <View style={styles.Navigate}>
          <Icon name={'chevron-right'} size={20} style={styles.CheckoutIcon} color={colors.palette.blue04} />
        </View>
      </CustomTouchableOpacity>
      <PaginationDots totalBanners={totalBanners} currentIndex={currentIndex} />
    </View>
    <View style={styles.BannerImageContainerRegular}>
      <ImageBackground source={bannerImage} style={styles.BannerImageWeb} resizeMode="cover">
        <View style={styles.topArrowContainerForRegular}>
          <CustomTouchableOpacity
            style={[styles.arrowContainer, { opacity: currentIndex === 0 ? 0.5 : 1 }]}
            onPress={onPrevBanner}
            disabled={currentIndex === 0}
          >
            <Icon name="chevron-left" size={12} color={colors.palette.blue04} />
          </CustomTouchableOpacity>
          <CustomTouchableOpacity
            style={[styles.arrowContainer, { opacity: currentIndex === totalBanners - 1 ? 0.5 : 1 }]}
            onPress={onNextBanner}
            disabled={currentIndex === totalBanners - 1}
          >
            <Icon name="chevron-right" size={12} color={colors.palette.blue04} />
          </CustomTouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  </View>
)
