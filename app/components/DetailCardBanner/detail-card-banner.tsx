import React from 'react'
import { View, Text, Image, StyleProp, TextStyle, ImageStyle, TouchableWithoutFeedback } from 'react-native'
import { styles } from './detail-card-banner.style'
import Icon from '@expo/vector-icons/EvilIcons'
import { CustomImage, CustomImageSource } from '../custom-image'
import { colors } from '@poker-shots/theme'
import { getImage } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { truncateString } from './detail-card-banner.helper'

interface IDetailCardBannerProps {
  bannerTitle?: string
  bannerSubTitle?: string
  bannerImage?: CustomImageSource
  showCheckoutButtonInBanner?: boolean
  customBannerSubTitleStyle?: StyleProp<TextStyle>
  customBannerImageStyle?: any
  onPressBanner?: () => void
  currentIndex?: number
  totalBanners?: number
  onPaginationDotPress?: (index: number) => void
  isTournament?: boolean
  tournamentTitle?: string
  tournamentSubTitle?: string
  tournamentPrize?: string
  position?: any
  currentBannerPostionTitle?: string
}

export const DetailCardBanner: React.FC<IDetailCardBannerProps> = (props) => {
  const {
    bannerTitle,
    bannerImage,
    showCheckoutButtonInBanner = false,
    customBannerImageStyle,
    onPressBanner,
    currentIndex = 0,
    totalBanners = 1,
    onPaginationDotPress,
    isTournament = false,
    tournamentTitle,
    tournamentSubTitle,
    position,
    currentBannerPostionTitle
  } = props

  const getUpdatedSubtitle = truncateString(tournamentSubTitle)

  const renderPaginationDots = () => {
    if (totalBanners <= 1) return null

    return (
      <View style={styles.bannerPaginationContainer}>
        {Array.from({ length: totalBanners }, (_, index) => (
          <TouchableWithoutFeedback key={index} onPress={() => onPaginationDotPress?.(index)}>
            <View
              style={[
                styles.bannerPaginationDot,
                currentIndex === index ? styles.activeBannerPaginationDot : styles.inactiveBannerPaginationDot
              ]}
            />
          </TouchableWithoutFeedback>
        ))}
      </View>
    )
  }

  const renderTournamentBanner = () => (
    <CustomTouchableOpacity style={styles.BannerContainer} onPress={onPressBanner}>
      <Image source={getImage('banner_decorator')} style={styles.BannerDecoratorImage} />
      <View style={styles.BannerContentContainer}>
        <View style={styles.BannerContent}>
          <View style={styles.tournamentTitleContainer}>
            <Text style={styles.tournamentTitle}>{tournamentTitle}</Text>
            <Text style={styles.tournamentSubTitle}>{getUpdatedSubtitle}</Text>
          </View>
          <CustomTouchableOpacity style={styles.tournamentPrizeContainer} onPress={onPressBanner}>
            <Text style={styles.tournamentWinLabel}>
              {currentBannerPostionTitle} <Text style={styles.tournamentPrizeText}>{position}</Text>
            </Text>
          </CustomTouchableOpacity>
          {renderPaginationDots()}
        </View>
        <CustomImage source={bannerImage} style={[styles.BannerImage, customBannerImageStyle]} />
      </View>
    </CustomTouchableOpacity>
  )

  if (isTournament) {
    return renderTournamentBanner()
  }

  return (
    <CustomTouchableOpacity style={styles.BannerContainer} onPress={onPressBanner}>
      <Image source={getImage('banner_decorator')} style={styles.BannerDecoratorImage} />
      <View style={styles.BannerContentContainer}>
        <View style={styles.BannerContent}>
          <View>
            <Text style={styles.BannerTitle}>{bannerTitle}</Text>
          </View>
          {showCheckoutButtonInBanner && (
            <CustomTouchableOpacity style={styles.BannerButton} onPress={onPressBanner}>
              <Text style={styles.ButtonText}>Checkout</Text>
              <View style={styles.Navigate}>
                <Icon name={'chevron-right'} size={20} style={styles.CheckoutIcon} color={colors.palette.blue04} />
              </View>
            </CustomTouchableOpacity>
          )}
          {renderPaginationDots()}
        </View>
        <CustomImage source={bannerImage} style={[styles.BannerImage, customBannerImageStyle]} />
      </View>
    </CustomTouchableOpacity>
  )
}
