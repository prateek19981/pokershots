import { getRemoteSource } from '@baazi-games/rn-utils-images'
import { CustomImageSource } from '@poker-shots/components'
import { config } from '@poker-shots/config'
import { getSource } from '@poker-shots/utils'

export const AllImages = [
  'splash_icon',
  'avatar_1',
  'profile_bg',
  'supreme_hand',
  'mega_splash',
  'banner_decorator',
  'session_listing_games_chip',
  'session_listing_card_deck',
  'session_listing_amount',
  'session_listing_profit',
  'session_listing_loss',
  'info_box_decorator',
  'bomb_pot_bomb_icon',
  'tags_bookmark',
  'edit',
  'pb_logo',
  'tags_icon',
  'session_listing_play_icon',
  'info_box_decorator',
  'tag_icon',
  'edit_icon',
  'delete_icon',
  'warning_icon',
  'bookmark_icon',
  'pb_logo',
  'tournament_rank_icon',
  'tournament_trophy'
] as const

export type ImageType = (typeof AllImages)[number]

export const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets/pokershots`

export const remoteImageMap: Record<ImageType, { uri: string } | null> = {
  splash_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-icon.webp`),
  avatar_1: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-17.webp`),
  profile_bg: getRemoteSource('https://res.cloudinary.com/dzo32o5wa/image/upload/v1733226907/pokershots/t5mtdbjjhekp6bef7zg8.webp'),
  supreme_hand: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1733476252/supreme-hand_mzn1g3.webp'),
  mega_splash: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1733474985/mega-splash_p6cp6i.webp'),
  banner_decorator: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1733838149/banner-decorator.webp'),
  bomb_pot_bomb_icon: require('./hand-info/bomb-pot-bomb-icon.webp'),
  tags_icon: require('./tagged-hands/tag.webp'),
  tags_bookmark: require('./hand-info/tags-bookmark.webp'),
  info_box_decorator: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1734603118/info_box_decorator_xwjnj8.webp'),
  session_listing_games_chip: getSource(require('../images/session-listing-card/games-chip.webp')),
  session_listing_card_deck: getSource(require('../images/session-listing-card/card-deck.webp')),
  session_listing_amount: getSource(require('../images/session-listing-card/amount.webp')),
  session_listing_profit: getSource(require('../images/session-listing-card/profit.webp')),
  session_listing_loss: getSource(require('../images/session-listing-card/loss.webp')),
  edit: require('./tagged-hands/edit.webp'),
  session_listing_play_icon: getSource(require('../images/session-listing-card/play-icon.webp')),
  tag_icon: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1735156482/tag_icon_axbj1h.webp'),
  edit_icon: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1735156482/edit_icon_up0iy0.webp'),
  delete_icon: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1735156482/delete_icon_c3w0wt.webp'),
  warning_icon: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1735155891/warning_jtu42v.webp'),
  bookmark_icon: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1735124590/bookmark_tnnn6s.webp'),
  pb_logo: require('./hand-info/pb-logo.webp'),
  tournament_rank_icon: getSource(require('./tournament/rank-icon.webp')),
  tournament_trophy: getSource(require('./tournament/tournament-trophy.webp'))
}

export type RemoteImageType = keyof typeof remoteImageMap

const ImageMap = {}

export const getImage = (key: ImageType | RemoteImageType): CustomImageSource => {
  if (remoteImageMap[key] && !ImageMap[key]) {
    ImageMap[key] = remoteImageMap[key]
  }
  return ImageMap[key]
}
