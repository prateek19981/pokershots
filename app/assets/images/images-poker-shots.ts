import { getRemoteSource, getSource } from '@baazi-games/rn-utils-images'
import { CustomImageSource } from '@baazi-games/poker-shots/components'
import { STATIC_IMAGE_CONFIG_BASE_URL } from '@baazi-games/poker-shots/assets'

export const AllImages = [
  'splash_icon',
  'games-chip',
  'card-deck'
] as const
export type ImageType = (typeof AllImages)[number]

export const remoteImageMap: Record<string, { uri: string } | null> = {
  'splash_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-icon.webp`),
  'games-chip': getSource(require('../images/session-listing-card/games-chip.webp')),
  'card-deck': getSource(require('../images/session-listing-card/card-deck.webp'))
}

export type RemoteImageType = (keyof typeof remoteImageMap)

const ImageMap = {}

export const getImage = (key: ImageType | RemoteImageType): CustomImageSource => {
  if (remoteImageMap[key] && !ImageMap[key]) {
    ImageMap[key] = remoteImageMap[key]
  }
  return ImageMap[key]
}
