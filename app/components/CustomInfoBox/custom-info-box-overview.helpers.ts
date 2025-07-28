import { BANNER_DATA_CASH_GAMES, BANNER_DATA_TOURNAMENTS } from '../../screens/pokershot-home/cash-section/cash-section.constants'
import { COMPONENTS } from '../../screens/pokershot-home/constants'
import { BANNER_TYPES } from '../DetailCard/home-detail-card.constants'

export const getBannerTitle = ({ item, currentBannerIndex, isTournament }) => {
  const banners = item?.visibleBanners
  const isDataInvalid = banners.length === 0 || currentBannerIndex >= banners.length
  if (isDataInvalid) return undefined
  const key = banners[currentBannerIndex]
  return isTournament ? BANNER_DATA_TOURNAMENTS[key]?.title : BANNER_DATA_CASH_GAMES[key]?.title
}

export const getBannerImage = ({ item, currentBannerIndex, isTournament }) => {
  const banners = item?.visibleBanners
  const isDataInvalid = banners.length === 0 || currentBannerIndex >= banners.length
  if (isDataInvalid) return undefined
  const key = banners[currentBannerIndex]
  return isTournament ? BANNER_DATA_TOURNAMENTS[key]?.image : BANNER_DATA_CASH_GAMES[key]?.image
}

export const getIsCurrentBannerTopHand = ({ item, currentBannerIndex }) => {
  const banners = item?.visibleBanners
  const isDataInvalid = banners.length === 0 || currentBannerIndex >= banners.length
  if (isDataInvalid) return false
  return banners[currentBannerIndex] === BANNER_TYPES.TOP_HAND
}

export const getIsCurrentBannerSplash = ({ item, currentBannerIndex }) => {
  const banners = item?.visibleBanners
  const isDataInvalid = banners.length === 0 || currentBannerIndex >= banners.length
  if (isDataInvalid) return false
  return banners[currentBannerIndex] === BANNER_TYPES.MEGA_SPLASH
}

export const getBannerPosition = ({ data, item, currentBannerIndex }) => {
  const banners = item?.visibleBanners
  const isDataInvalid = banners.length === 0 || currentBannerIndex >= banners.length
  if (isDataInvalid) return undefined
  const key = banners[currentBannerIndex]
  const bannerData = data?.bannerData?.[key]
  if (!bannerData) return undefined
  return key !== BANNER_TYPES.BEST_RANK_TOUR ? bannerData.amount_won : bannerData.rank
}

export const getBannerSubtitle = ({ data, item, currentBannerIndex }) => {
  const banners = item?.visibleBanners
  const isDataInvalid = banners.length === 0 || currentBannerIndex >= banners.length
  if (isDataInvalid) return ''
  const key = banners[currentBannerIndex]
  return data?.bannerData?.[key]?.tournament_name || ''
}

export const getCurrentBannerPositionTitle = ({ item, currentBannerIndex }) => {
  const banners = item?.visibleBanners
  const isDataInvalid = !Array.isArray(banners) || banners.length === 0 || currentBannerIndex >= banners.length
  if (isDataInvalid) return ''
  const key = banners[currentBannerIndex]
  return key === BANNER_TYPES.BEST_RANK_TOUR ? 'Rank:' : 'Win:'
}

export const getTotalBanners = (infoBoxes) => {
  if (!Array.isArray(infoBoxes)) return 0
  for (const column of infoBoxes) {
    if (!Array.isArray(column)) continue
    for (const item of column) {
      if (item?.type === COMPONENTS.BANNER && Array.isArray(item?.visibleBanners)) {
        return item.visibleBanners.length
      }
    }
  }
  return 0
}
