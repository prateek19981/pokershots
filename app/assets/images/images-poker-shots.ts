import { getRemoteSource } from '@baazi-games/rn-utils-images'
import { CustomImageSource } from '@poker-shots/components'
import { config } from '@poker-shots/config'
import { getSource } from '../../utils/device'

export const AllImages = [
  'image_desk',
  'splash_icon',
  'profile_bg',
  'sensei_banner',
  'sensei_banner1',
  'sensei_mobile',
  'sensei_mobile_banner',
  'supreme_hand',
  'mega_splash',
  'top_hand',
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
  'bookmark_icon',
  'pb_logo',
  'historyYellow',
  'locationImage',
  'mobile',
  'noLeaderboards',
  'skillCardAheadCrown',
  'skillCardHeaderBgDark',
  'skillCardRankBlueBg',
  'skillCardRankRedBg',
  'skillCardVersusIconLight',
  'timeLine',
  'topScoreYellow',
  'tournamentEntryIcon',
  'tournamentPrizeIcon',
  'tournamentTicketIcon',
  'rankOne',
  'rankTwo',
  'rankThree',
  'tournament_rank_icon',
  'tournament_trophy',
  'rank_trophy',
  'bookmark_icon',
  'info_box_decorator',
  'card_container',
  'avatar_1',
  'card_selected',
  'tap_to_place',
  'tap_cards',
  'hand_pointer',
  'copy_icon',
  'bookmarked_icon',
  'game_table_desktop',
  'grouped_coins',
  'tournament_empty',
  'cash_empty',
  'session_and_hands_empty',
  'bomb_icon',
  'ev_cashout',
  'rit_1',
  'rit_2',
  'splash',
  'vpip_mobile',
  'vpip_web',
  'ev_tag',
  'splash_tag',
  'ic_addition'
] as const

export type ImageType = (typeof AllImages)[number]

export const STATIC_IMAGE_CONFIG_BASE_URL = `${config.STATIC_IMAGE_CONFIG_BASE_URL}/assets/pokershots`

export const remoteImageMap: Record<ImageType, { uri: string } | null> = {
  splash_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/splash-the-pot/splash-icon.webp`),
  profile_bg: getSource(require('../images/home/profile-bg.webp')),
  sensei_banner: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/sensei-header/sensai_banner_without_circle.webp`),
  sensei_banner1: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/sensei-header/sensei_banner1.webp`),
  sensei_mobile: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/sensei-header/sensei_mobile.webp`),
  sensei_mobile_banner: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/sensei-header/sensei-mobile-banner.webp`),
  sensei_circles: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/sensei-header/Sensei_elemt circle.webp`),

  // Common Images
  supreme_hand: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/supreme-hand.webp`),
  mega_splash: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/mega-splash.webp`),
  top_hand: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/top-hand.webp`),
  banner_decorator: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/banner-decorator.webp`),
  info_box_decorator: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/info_box_decorator.webp`),
  tag_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/tag-icon.webp`),
  edit_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/edit_icon.webp`),
  delete_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/delete_icon.webp`),
  bookmark_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/bookmark.webp`),

  session_listing_games_chip: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/games-chip.webp`),
  session_listing_card_deck: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/card-deck.webp`),
  session_listing_amount: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/amount.webp`),
  session_listing_profit: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/profit.webp`),
  session_listing_loss: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/loss.webp`),
  session_listing_play_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/play-icon.webp`),
  pb_logo: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/hand-info/pb-logo.webp`),

  // Career header images
  historyYellow: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/history-yellow.webp`),
  locationImage: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/location.webp`),
  mobile: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/mobile.webp`),
  noLeaderboards: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/no-leaderboards.webp`),
  skillCardAheadCrown: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/skill-card-ahead-crown.webp`),
  skillCardHeaderBgDark: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/skill-card-header-bg-dark.webp`),
  skillCardRankBlueBg: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/skill-card-rank-blue-bg.webp`),
  skillCardRankRedBg: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/skill-card-rank-red-bg.webp`),
  skillCardVersusIconLight: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/skill-card-versus-icon-light.webp`),
  timeLine: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/time-line.webp`),
  topScoreYellow: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/top-score-yellow.webp`),
  tournamentEntryIcon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/tournament-entry-icon.webp`),
  tournamentPrizeIcon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/tournament-prize-icon.webp`),
  tournamentTicketIcon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/career-header/tournament-ticket-icon.web`),

  // rank images
  rankOne: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ranks/rank-1.webp`),
  rankTwo: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ranks/rank-2.webp`),
  rankThree: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/ranks/rank-3.webp`),

  tournament_rank_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament/rank-icon.webp`),
  tournament_trophy: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament/tournament-trophy.webp`),
  rank_trophy: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tournament/rank-trophy.webp`),
  bomb_pot_bomb_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/hand-info/bomb-pot-bomb-icon.webp`),
  tags_bookmark: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/hand-info/tags-bookmark.webp`),
  edit: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tagged-hands/edit.webp`),
  tags_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/tagged-hands/tag.webp`),
  bomb_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/bomb-icon.webp`),
  ev_cashout: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/ev-cashout.webp`),
  rit_1: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/rit-1.webp`),
  rit_2: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/rit-2.webp`),
  splash: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/splash.webp`),
  vpip_mobile: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/vpip-mobile.webp`),
  vpip_web: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/vpip-web.webp`),
  ev_tag: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/ev-tag.webp`),
  splash_tag: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/splash-tag.webp`),
  ic_addition: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/ic-addition.webp`),

  avatar_1: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/components/icon-avatar/avatar-17.webp`),
  card_container: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/shadow/card-container.webp`),
  image_desk: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/odds-calculator/game-table.webp`),
  card_selected: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/icon-card/shadow/card-selected.webp`),
  tap_to_place: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/odds-calculator/tap.webp`),
  tap_cards: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/odds-calculator/tap-to-place.webp`),
  hand_pointer: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/odds-calculator/hand-pointer.webp`),
  copy_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/copy-icon.webp`),
  tournament_empty: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/tournament_empty.webp`),
  cash_empty: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/cash_empty.webp`),
  session_and_hands_empty: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/common/session_and_hands_empty.webp`),
  bookmarked_icon: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/session-listing-card/bookmarked.webp`),
  game_table_desktop: getRemoteSource('https://res.cloudinary.com/dwazskky2/image/upload/v1741632969/game-table-desktop_m68hk7.webp'),
  grouped_coins: getRemoteSource(`${STATIC_IMAGE_CONFIG_BASE_URL}/rival-hands-listing-card/grouped-coins.webp`)
}

export type RemoteImageType = keyof typeof remoteImageMap

const ImageMap = {}

export const getImage = (key: ImageType | RemoteImageType | string): CustomImageSource => {
  if (remoteImageMap[key] && !ImageMap[key]) {
    ImageMap[key] = remoteImageMap[key]
  }
  return ImageMap[key]
}
