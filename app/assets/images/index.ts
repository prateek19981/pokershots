import { config } from '@baazi-games/poker-shots/config'
import { getImage } from './images-poker-shots'

export { DeckType, CardType, CardFanType, getOFCDeckCardImage, getPokerDeckCardImage, getPokerDeckCardFanImage, AllCards } from './images-poker-cards'
export { ImageType, getImage, AllImages } from './images-poker-shots'

export const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets/migration`

export const getLbRankImage = (lbRank: number) => {
  lbRank = Number(lbRank)
  switch (lbRank) {
    case 1:
      return getImage('lb_rank_1')
    case 2:
      return getImage('lb_rank_2')
    case 3:
      return getImage('lb_rank_3')
    default:
      return null
  }
}
