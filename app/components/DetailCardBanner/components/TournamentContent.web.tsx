import React from 'react'
import { View, Text } from 'react-native'
import { styles } from '../detail-card-banner.style'
import { PaginationDots } from './PaginationDots.web'
import { colors } from '@poker-shots/theme'
import classes from '../detail-card-banner.module.css'
import { CustomImage, CustomImageSource } from '../../custom-image'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { Icon } from '@rneui/base'

interface Props {
  bannerTitle?: string
  tournamentSubTitle?: string
  currentBannerPostionTitle?: string
  position?: string
  bannerImage?: CustomImageSource
  customBannerImageStyle?: any
  onPressBanner?: () => void
  currentIndex: number
  totalBanners: number
  onPrevBanner?: () => void
  onNextBanner?: () => void
}

export const TournamentContent: React.FC<Props> = ({
  bannerTitle,
  tournamentSubTitle,
  currentBannerPostionTitle,
  position,
  bannerImage,
  customBannerImageStyle,
  onPressBanner,
  currentIndex,
  totalBanners,
  onPrevBanner,
  onNextBanner
}) => (
  <View style={[styles.BannerContentContainer, { $$css: true, _: classes.BannerContentContainerTournament }]}>
    <View style={[styles.BannerContent, { $$css: true, _: classes.BannerContent }]}>
      <View>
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
          <PaginationDots totalBanners={totalBanners} currentIndex={currentIndex} />
        </View>
        <View style={styles.rightBottomContainer}>
          {bannerImage && <CustomImage source={bannerImage} style={[styles.tournamentBannerImageWeb, customBannerImageStyle]} />}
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
    </View>
  </View>
)
