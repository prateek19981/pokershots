import { config } from '@poker-shots/config'
import { getRemoteSource } from '@baazi-games/rn-utils-images'
export const AllAvatarImages = [
  'none',
  'image_avatar_1',
  'image_avatar_2',
  'image_avatar_3',
  'image_avatar_4',
  'image_avatar_5',
  'image_avatar_6',
  'image_avatar_7',
  'image_avatar_8',
  'image_avatar_9',
  'image_avatar_10',
  'image_avatar_11',
  'image_avatar_12',
  'image_avatar_13',
  'image_avatar_14',
  'image_avatar_15',
  'image_avatar_16',
  'image_avatar_17',
  'image_avatar_18',
  'image_avatar_19',
  'image_avatar_20',
  'image_avatar_21',
  'image_avatar_22',
  'image_avatar_23',
  'image_avatar_24',
  'image_avatar_25',
  'image_avatar_26',
  'image_avatar_27',
  'image_avatar_28',
  'image_avatar_29',
  'image_avatar_30',
  'tutorial_image_avatar_101',
  'tutorial_image_avatar_102',
  'tutorial_image_avatar_103',
  'tutorial_image_avatar_104',
  'tutorial_image_avatar_105',
  'image_avatar_1001',
  'image_avatar_1002',
  'image_avatar_1003',
  'image_avatar_1004',
  'image_avatar_1005',
  'image_avatar_1006',
  'image_avatar_1007',
  'image_avatar_1008',
  'image_avatar_1009',
  'image_avatar_1010',
  'image_avatar_2001',
  'image_avatar_2002',
  'image_avatar_2003',
  'image_avatar_2004',
  'image_avatar_2005',
  'image_avatar_2006'
] as const
export type AvatarImageType = (typeof AllAvatarImages)[number]
export const isValidAvatarImageType = (x: any): x is AvatarImageType => AllAvatarImages.includes(x)

const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets/components/icon-avatar-new`

const getAvatarResource = (key: AvatarImageType): CustomImageSourceType | null => {
  switch (key) {
    case 'none':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1.webp`)
    case 'image_avatar_1':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1.webp`)
    case 'image_avatar_2':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-2.webp`)
    case 'image_avatar_3':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-3.webp`)
    case 'image_avatar_4':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-4.webp`)
    case 'image_avatar_5':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-5.webp`)
    case 'image_avatar_6':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-6.webp`)
    case 'image_avatar_7':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-7.webp`)
    case 'image_avatar_8':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-8.webp`)
    case 'image_avatar_9':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-9.webp`)
    case 'image_avatar_10':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-10.webp`)
    case 'image_avatar_11':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-11.webp`)
    case 'image_avatar_12':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-12.webp`)
    case 'image_avatar_13':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-13.webp`)
    case 'image_avatar_14':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-14.webp`)
    case 'image_avatar_15':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-15.webp`)
    case 'image_avatar_16':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-16.webp`)
    case 'image_avatar_17':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-17.webp`)
    case 'image_avatar_18':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-18.webp`)
    case 'image_avatar_19':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-19.webp`)
    case 'image_avatar_20':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-20.webp`)
    case 'image_avatar_21':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-21.webp`)
    case 'image_avatar_22':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-22.webp`)
    case 'image_avatar_23':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-23.webp`)
    case 'image_avatar_24':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-24.webp`)
    case 'image_avatar_25':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-25.webp`)
    case 'image_avatar_26':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-26.webp`)
    case 'image_avatar_27':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-27.webp`)
    case 'image_avatar_28':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-28.webp`)
    case 'image_avatar_29':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-29.webp`)
    case 'image_avatar_30':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-30.webp`)
    case 'tutorial_image_avatar_101':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tutorial_image_avatar_101.webp`)
    case 'tutorial_image_avatar_102':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tutorial_image_avatar_102.webp`)
    case 'tutorial_image_avatar_103':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tutorial_image_avatar_103.webp`)
    case 'tutorial_image_avatar_104':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tutorial_image_avatar_104.webp`)
    case 'tutorial_image_avatar_105':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tutorial_image_avatar_105.webp`)
    case 'image_avatar_1001':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1001.webp`)
    case 'image_avatar_1002':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1002.webp`)
    case 'image_avatar_1003':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1003.webp`)
    case 'image_avatar_1004':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1004.webp`)
    case 'image_avatar_1005':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1005.webp`)
    case 'image_avatar_1006':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1006.webp`)
    case 'image_avatar_1007':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1007.webp`)
    case 'image_avatar_1008':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1008.webp`)
    case 'image_avatar_1009':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1009.webp`)
    case 'image_avatar_1010':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1010.webp`)
    case 'image_avatar_2001':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-2001.webp`)
    case 'image_avatar_2002':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-2002.webp`)
    case 'image_avatar_2003':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-2003.webp`)
    case 'image_avatar_2004':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-2004.webp`)
    case 'image_avatar_2005':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-2005.webp`)
    case 'image_avatar_2006':
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-2006.webp`)

    default:
      return getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/avatar-1.webp`)
  }
}

const AvatarsImageMap = {}

export const getAvatarImage = (key: AvatarImageType) => {
  if (!AvatarsImageMap[key]) {
    AvatarsImageMap[key] = getAvatarResource(key)
  }
  return AvatarsImageMap[key]
}

export const getAvatarIcon = (avatarId = 1): AvatarImageType => {
  avatarId = Number(avatarId % 29)

  if (isValidAvatarImageType(`image_avatar_${avatarId}`)) {
    return `image_avatar_${avatarId}` as AvatarImageType
  }
  return 'image_avatar_1'
}
