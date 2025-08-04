import React from 'react'
import { InfoBoxItem } from './InfoBoxItem.web'
import { DetailCardBanner } from '../../DetailCardBanner/detail-card-banner'
import {
  getBannerImage,
  getBannerPosition,
  getBannerSubtitle,
  getBannerTitle,
  getCurrentBannerPositionTitle,
  getIsCurrentBannerSplash
} from '../custom-info-box-overview.helpers'
import { COMPONENTS } from '../../../screens/pokershot-home/constants'
import { getImage } from '@poker-shots/assets'

export const RenderItem = ({
  item,
  onPress,
  onPressBanner,
  isTournament,
  shouldShowInfoIcon,
  toolTipContainerStyle,
  currentBannerIndex,
  handlePrevBanner,
  handleNextBanner,
  data
}) => {
  if (item.type === COMPONENTS.INFO_BOX) {
    return (
      <InfoBoxItem
        {...item}
        onPress={onPress}
        isTournament={isTournament}
        shouldShowInfoIcon={shouldShowInfoIcon}
        toolTipContainerStyle={toolTipContainerStyle}
      />
    )
  }

  if (item.type === COMPONENTS.BANNER && item?.visibleBanners?.length > 0) {
    const bannerTitle = getBannerTitle({ item, currentBannerIndex, isTournament })
    const bannerImage = getBannerImage({ item, currentBannerIndex, isTournament })
    const position = getBannerPosition({ data, item, currentBannerIndex })
    const currentBannerPositionTitle = getCurrentBannerPositionTitle({ item, currentBannerIndex })
    const bannerSubTitle = getBannerSubtitle({ data, item, currentBannerIndex })
    const isCurrentBannerSplash = getIsCurrentBannerSplash({ item, currentBannerIndex })

    return (
      <DetailCardBanner
        bannerTitle={bannerTitle}
        bannerImage={getImage(bannerImage)}
        onPressBanner={() => onPressBanner?.(item?.visibleBanners[currentBannerIndex])}
        currentIndex={currentBannerIndex}
        totalBanners={item?.visibleBanners.length}
        onPrevBanner={handlePrevBanner}
        onNextBanner={handleNextBanner}
        customBannerContainerHeight={item?.customBannerContainerHeight}
        tournamentSubTitle={bannerSubTitle}
        position={position}
        currentBannerPostionTitle={currentBannerPositionTitle}
        isTournament={isTournament}
        isCurrentBannerSplash={isCurrentBannerSplash}
      />
    )
  }

  return null
}
