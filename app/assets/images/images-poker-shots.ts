import { getRemoteSource, getSource } from '@baazi-games/rn-utils-images'
import { CustomImageSource } from '@baazi-games/poker-shots/components'
import { config } from '@baazi-games/poker-shots/config'

export const AllImages = [
  'splash_icon',
  'avatar_1',
  'profile_bg',
] as const
export type ImageType = (typeof AllImages)[number]

export const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets/migration`

export const remoteImageMap: Record<ImageType, { uri: string } | null> = {
  'splash_icon': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-icon.webp`),
  'avatar_1': getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-17.webp`),
  'profile_bg': getRemoteSource('https://res.cloudinary.com/dzo32o5wa/image/upload/v1733226907/pokershots/t5mtdbjjhekp6bef7zg8.webp'),
}

export type RemoteImageType = (keyof typeof remoteImageMap)

const ImageMap = {}

export const getImage = (key: ImageType | RemoteImageType): CustomImageSource => {
  if (remoteImageMap[key] && !ImageMap[key]) {
    ImageMap[key] = remoteImageMap[key]
  }
  return ImageMap[key]
}
