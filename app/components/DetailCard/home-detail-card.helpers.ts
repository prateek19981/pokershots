import { getImage } from '@poker-shots/assets'
import { BANNER_TYPES } from './home-detail-card.constants'

export const getBannerImage = (isTournament, imageTournament, imageCashGames) =>
  isTournament ? getImage(imageTournament) : getImage(imageCashGames)

export const getCurrentBannerPostionTitle = (banner) => (banner === BANNER_TYPES.BEST_RANK_TOUR ? 'Rank:' : 'Win:')

export const getPosition = (banner, data) => {
  const isBannerBestRankTour = banner !== BANNER_TYPES.BEST_RANK_TOUR
  const { bannerData = {} } = data
  const currentBannerData = bannerData?.[banner]
  const amountWon = currentBannerData?.amount_won
  const rank = currentBannerData?.rank
  return isBannerBestRankTour ? amountWon : rank
}
