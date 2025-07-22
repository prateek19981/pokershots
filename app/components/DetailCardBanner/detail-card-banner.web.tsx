import React from 'react'
import { View, Text, Image, StyleProp, TextStyle, ImageStyle, TouchableWithoutFeedback } from 'react-native'
import { styles } from './detail-card-banner.style'
import Icon from '@expo/vector-icons/EvilIcons'
import { MaterialCommunityIcons as MaterialIcon } from '@expo/vector-icons'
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
  currentIndex?: number
  totalBanners?: number
  onPrevBanner?: any
  onNextBanner?: any
}

export const DetailCardBanner: React.FC<IDetailCardBannerProps> = (props) => {
  const {
    bannerTitle,
    bannerSubTitle,
    bannerImage,
    customBannerTitleStyle,
    customBannerSubTitleStyle,
    customBannerImageStyle,
    customBannerContainerHeight = '45%',
    customBannerContent = {},
    onPressBanner,
    isTournament = false,
    currentIndex = 0,
    totalBanners = 1,
    onPrevBanner,
    onNextBanner,
    tournamentSubTitle = '',
    position = '',
    currentBannerPostionTitle = ''
  } = props

  const renderPaginationDots = () => {
    if (totalBanners <= 1) return null

    return (
      <View style={styles.bannerPaginationContainer}>
        {Array.from({ length: totalBanners }, (_, index) => (
          <View
            key={index}
            style={[
              styles.bannerPaginationDot,
              currentIndex === index ? styles.activeBannerPaginationDot : styles.inactiveBannerPaginationDot
            ]}
          />
        ))}
      </View>
    )
  }

  const renderArrows = () => {
    if (totalBanners <= 1) return null

    return (
      <View style={{ flexDirection: 'row', gap: 16, justifyContent: 'center' }}>
        {/* Left Arrow */}
        <CustomTouchableOpacity
          style={[styles.arrowContainer, { opacity: currentIndex === 0 ? 0.5 : 1 }]}
          onPress={onPrevBanner}
          disabled={currentIndex === 0}
        >
          <MaterialIcon name="chevron-left" size={12} color={colors.palette.blue04} />
        </CustomTouchableOpacity>

        {/* Right Arrow */}
        <CustomTouchableOpacity
          style={[styles.arrowContainer, { opacity: currentIndex === totalBanners - 1 ? 0.5 : 1 }]}
          onPress={onNextBanner}
          disabled={currentIndex === totalBanners - 1}
        >
          <MaterialIcon name="chevron-right" size={12} color={colors.palette.blue04} />
        </CustomTouchableOpacity>
      </View>
    )
  }

  if (isTournament) {
    return (
      <CustomTouchableOpacity
        style={[{ $$css: true, _: classes.BannerContainer }, { height: customBannerContainerHeight }]}
        // onPress={onPressBanner}
      >
        <Image source={getImage('splash_icon')} style={styles.BannerDecoratorImage} />
        <View style={[styles.BannerContentContainer, { $$css: true, _: classes.BannerContentContainerTournament }]}>
          <View style={[styles.BannerContent, { $$css: true, _: classes.BannerContent }]}>
            <View>
              {/* Best Rank Label */}
              <Text style={styles.BestRankLabel}>{bannerTitle}</Text>
              <Text style={styles.tournamentBannerTitle}>{tournamentSubTitle}</Text>
            </View>
            <View style={styles.bottomContainer}>
              <View style={styles.leftBottomContainer}>
                <CustomTouchableOpacity style={styles.tournamentPrizeContainer} onPress={onPressBanner}>
                  <Text style={styles.tournamentWinLabel}>
                    {currentBannerPostionTitle} <Text style={styles.tournamentPrizeText}>{position}</Text>
                  </Text>
                </CustomTouchableOpacity>
                {renderPaginationDots()}
              </View>
              <View style={styles.rightBottomContainer}>
                {bannerImage && <CustomImage source={bannerImage} style={[styles.tournamentBannerImage, customBannerImageStyle]} />}
                <View style={styles.bottomArrowContainer}>{renderArrows()}</View>
              </View>
            </View>
          </View>
        </View>
      </CustomTouchableOpacity>
    )
  }
  return (
    <CustomTouchableOpacity
      style={[{ $$css: true, _: classes.BannerContainer }, { height: customBannerContainerHeight }]}
      // onPress={onPressBanner}
    >
      <Image source={getImage('splash_icon')} style={styles.BannerDecoratorImage} />
      <View style={[styles.BannerContentContainer, { $$css: true, _: classes.BannerContentContainer }]}>
        <View style={[styles.BannerContent, { $$css: true, _: classes.BannerContent }, customBannerContent]}>
          {
            <View>
              <Text style={[styles.BannerTitle, customBannerTitleStyle]}>{bannerTitle}</Text>
            </View>
          }
          <CustomTouchableOpacity style={[{ $$css: true, _: classes.BannerButton }, styles.BannerButton]} onPress={onPressBanner}>
            <Text style={styles.ButtonText}>View Details</Text>
            <View style={styles.Navigate}>
              <Icon name={'chevron-right'} size={20} style={styles.CheckoutIcon} color={colors.palette.blue04} />
            </View>
          </CustomTouchableOpacity>
          {renderPaginationDots()}
        </View>
        <View>
          <CustomImage source={bannerImage} style={[styles.BannerImage, customBannerImageStyle]} />
          {renderArrows()}
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}
