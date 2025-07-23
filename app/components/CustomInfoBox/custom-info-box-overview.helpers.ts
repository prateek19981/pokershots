import { BANNER_DATA_CASH_GAMES, BANNER_DATA_TOURNAMENTS } from '../../screens/pokershot-home/cash-section/cash-section.constants'
import { COMPONENTS } from '../../screens/pokershot-home/constants'

export const getBannerTitle = ({ item, currentBannerIndex, isTournament }) => {
  const isVisibleBannersAvailable = item?.visibleBanners?.length > 0
  if (isVisibleBannersAvailable) {
    return isTournament
      ? BANNER_DATA_TOURNAMENTS[item?.visibleBanners?.[currentBannerIndex]]?.title
      : BANNER_DATA_CASH_GAMES[item?.visibleBanners?.[currentBannerIndex]]?.title
  }
}

export const getBannerImage = ({ item, currentBannerIndex, isTournament }) => {
  const isVisibleBannersAvailable = item?.visibleBanners?.length > 0
  if (isVisibleBannersAvailable) {
    return isTournament
      ? BANNER_DATA_TOURNAMENTS[item?.visibleBanners?.[currentBannerIndex]]?.image
      : BANNER_DATA_CASH_GAMES[item?.visibleBanners?.[currentBannerIndex]]?.image
  }
}

export const getIsCurrentBannerTopHand = ({ item, currentBannerIndex }) => {
  const isVisibleBannersAvailable = item?.visibleBanners?.length > 0
  if (isVisibleBannersAvailable) {
    return item?.visibleBanners[currentBannerIndex] === 'top_hand'
  }
}

export const getBannerPosition = ({ data, item, currentBannerIndex }) => {
  const isVisibleBannersAvailable = item?.visibleBanners?.length > 0
  if (isVisibleBannersAvailable) {
    return item?.visibleBanners[currentBannerIndex] !== 'best_ranked_tournament'
      ? data?.bannerData?.[item?.visibleBanners?.[currentBannerIndex]]?.amount_won
      : data?.bannerData?.[item?.visibleBanners?.[currentBannerIndex]]?.rank
  }
}

export const getBannerSubtitle = ({ data, item, currentBannerIndex }) => {
  const isVisibleBannersAvailable = item?.visibleBanners?.length > 0
  if (isVisibleBannersAvailable) {
    return data?.bannerData?.[item?.visibleBanners?.[currentBannerIndex]]?.tournament_name || ''
  }
}

export const getCurrentBannerPositionTitle = ({ item, currentBannerIndex }) => {
  const isVisibleBannersAvailable = item?.visibleBanners?.length > 0
  if (isVisibleBannersAvailable) {
    return item?.visibleBanners?.[currentBannerIndex] === 'best_ranked_tournament' ? 'Rank:' : 'Win:'
  }
}

export const getTotalBanners = (infoBoxes) => {
  for (const column of infoBoxes) {
    for (const item of column) {
      if (item.type === COMPONENTS.BANNER && item.visibleBanners) {
        return item?.visibleBanners?.length
      }
    }
  }
  return 0
}
