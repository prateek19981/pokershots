import React from 'react'
import { View, Text, ImageBackground } from 'react-native'
import { styles } from '../detail-card-banner.style'
import { PaginationDots } from './PaginationDots.web'
import { colors } from '@poker-shots/theme'
import classes from '../detail-card-banner.module.css'
import { CustomImageSource } from '../../custom-image'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { Icon } from '@rneui/base'
import { getUpdatedSubTitle } from '../detail-card-banner.helper'

interface Props {
  bannerTitle?: string
  tournamentSubTitle?: string
  currentBannerPostionTitle?: string
  position?: string
  bannerImage?: CustomImageSource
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
  onPressBanner,
  currentIndex,
  totalBanners,
  onPrevBanner,
  onNextBanner
}) => (
  <View style={[styles.BannerContentContainerTournamentWeb, { $$css: true, _: classes.BannerContentContainerTournament }]}>
    <View style={[styles.BannerContentWeb, { $$css: true, _: classes.BannerContentTournamentWeb }]}>
      <View style={{ marginTop: 12 }}>
        <Text style={styles.BestRankLabel}>{bannerTitle}</Text>
        <Text style={styles.tournamentBannerTitle}>{getUpdatedSubTitle(tournamentSubTitle)}</Text>
      </View>
      <View style={styles.bottomContainer}>
        <View style={styles.leftBottomContainer}>
          <CustomTouchableOpacity style={styles.tournamentPrizeContainerWeb} onPress={onPressBanner}>
            <Text style={styles.tournamentWinLabel}>
              {currentBannerPostionTitle} <Text style={styles.tournamentPrizeText}>{position}</Text>
            </Text>
          </CustomTouchableOpacity>
        </View>
        <View style={styles.rightBottomContainer}>
          <ImageBackground source={bannerImage} style={styles.tournamentBannerImageWeb}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 128, marginRight: 36 }}>
              <PaginationDots totalBanners={totalBanners} currentIndex={currentIndex} customStyles={styles.customStyles} />
              <View style={styles.topArrowContainerForTournmament}>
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
          </ImageBackground>
        </View>
      </View>
    </View>
  </View>
)
