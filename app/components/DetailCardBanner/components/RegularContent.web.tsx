import React from 'react'
import { View, Text } from 'react-native'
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
  customBannerImageStyle?: any
  onPressBanner?: () => void
  currentIndex: number
  totalBanners: number
  onPrevBanner?: () => void
  onNextBanner?: () => void
  customBannerContent?: any
}

export const RegularContent: React.FC<Props> = ({
  bannerTitle,
  bannerImage,
  customBannerTitleStyle,
  customBannerImageStyle,
  onPressBanner,
  currentIndex,
  totalBanners,
  onPrevBanner,
  onNextBanner,
  customBannerContent
}) => (
  <View style={[styles.BannerContentContainer, { $$css: true, _: classes.BannerContentContainer }]}>
    <View style={[styles.BannerContent, { $$css: true, _: classes.BannerContent }, customBannerContent]}>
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
    <View>
      <CustomImage source={bannerImage} style={[styles.BannerImageWeb, customBannerImageStyle]} />
      <View style={styles.topArrowContainer}>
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
    </View>
  </View>
)
