import React from 'react'
import { truncateString, shouldRenderPaginationDots } from './detail-card-banner.helper'
import { PaginationDots } from './components/PaginationDots'
import { BannerLayout } from './components/BannerLayout'
import { TournamentContent } from './components/TournamentContent'
import { RegularContent } from './components/RegularContent'
import { IDetailCardBannerProps } from './detail-card-banner.props'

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

  const paginationDots = shouldRenderPaginationDots(totalBanners) ? (
    <PaginationDots total={totalBanners} currentIndex={currentIndex} onDotPress={onPaginationDotPress} />
  ) : null

  return (
    <BannerLayout image={bannerImage} imageStyle={customBannerImageStyle} onPress={onPressBanner}>
      {isTournament ? (
        <TournamentContent
          title={tournamentTitle}
          subtitle={getUpdatedSubtitle}
          positionTitle={currentBannerPostionTitle}
          position={position}
          onPress={onPressBanner}
          paginationDots={paginationDots}
        />
      ) : (
        <RegularContent
          title={bannerTitle}
          showCheckout={showCheckoutButtonInBanner}
          onPress={onPressBanner}
          paginationDots={paginationDots}
        />
      )}
    </BannerLayout>
  )
}
