import { Device } from '@baazi-games/rn-utils-device'
import { colors } from '@poker-shots/theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const SKILL_HEADER_HEIGHT = 194
export const STATS_USERNAME_HEIGHT = 46
export const STATS_ITEM_HEIGHT = 340
export const STATS_ITEM_MARGIN_TOP = -60
const SKILL_BOARD_HEIGHT = 16
const SKILL_BOARD_MARGIN_BOTTOM = 16
const SKILL_BOARD_MARGIN_TOP = 16
const AVATAR_PADDING_TOP = 28
const RANK_WIDTH = 104
const RANK_HEIGHT = RANK_WIDTH * 18 / 101
export const APP_LOGO_RATIO = 863 / 240

const AVATAR_SIZE = 60
const AVATAR_RING_SIZE = AVATAR_SIZE + 4
const CROWN_WIDTH = 27
const CROWN_HEIGHT = CROWN_WIDTH / 27 * 15
const HEADER_ROTATE_ANGLE = ((Device.screenWidth - 32) / (360 - 32)) * 11.75

export const AVATAR_GRADIENT_COLORS = [colors.palette.black1616, colors.palette.white, colors.palette.black1616]
export const AVATAR_CROWN_GRADIENT_COLORS = [colors.palette.orangeE599, colors.palette.orangeFEFA, colors.palette.orangeEBAF]

export const TOTAL_SKILL_CARD_HEIGHT = STATS_ITEM_HEIGHT + SKILL_HEADER_HEIGHT + STATS_ITEM_MARGIN_TOP + SKILL_BOARD_MARGIN_TOP + SKILL_BOARD_HEIGHT + STATS_USERNAME_HEIGHT + SKILL_BOARD_MARGIN_BOTTOM

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.blueF4,
    marginTop: 4,
    marginHorizontal: 16,
    borderRadius: 16,
    height: TOTAL_SKILL_CARD_HEIGHT
  }  as ViewStyle,

  StatsVersusContainerInner: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  Crown: {
    position: 'absolute',
    top: -CROWN_HEIGHT + 2,
    left: (AVATAR_RING_SIZE - CROWN_WIDTH) / 2,
    width: CROWN_WIDTH,
    height: CROWN_HEIGHT
  } as ImageStyle,

  SkillScoreContainer: {
    marginTop: -12,
    width: AVATAR_RING_SIZE
  } as ViewStyle,

  SkillScoreTextContainer: {
    paddingHorizontal: 2,
    paddingVertical: 2
  } as ViewStyle,

  AvatarRing: {
    width: AVATAR_RING_SIZE,
    height: AVATAR_RING_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: AVATAR_RING_SIZE / 2
  } as ViewStyle,

  UserAvatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE
  } as ImageStyle,

  VersusDataHeaderColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  RankContainer: {
    position: 'absolute',
    top: -42,
    justifyContent: 'center',
    alignItems: 'center',
    height: RANK_HEIGHT,
    width: RANK_WIDTH,
    marginBottom: 24,
    flexDirection: 'row'
  } as ImageStyle,

  RankTextLabel: {
    fontSize: 11,

    color: colors.palette.grayBE
  } as TextStyle,

  RankText: {
    fontSize: 12,

    color: colors.palette.white
  } as TextStyle,

  VersusStatContainer: {
    alignItems: 'center',
    marginHorizontal: 16,
    backgroundColor: colors.palette.blueF4,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    marginTop: STATS_ITEM_MARGIN_TOP
  } as ViewStyle,

  HeaderLabelContainer: {
    marginTop: -STATS_ITEM_MARGIN_TOP - AVATAR_PADDING_TOP,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  HeaderDivider: {
    position: 'absolute',
    height: SKILL_HEADER_HEIGHT + Device.horizontalScreenScale(6) * 2,
    width: 4,
    marginTop: -Device.horizontalScreenScale(6),
    transform: [{ rotate: `${HEADER_ROTATE_ANGLE}deg` }],
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,

  VersusAvatarContainer: {
    paddingTop: AVATAR_PADDING_TOP,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: SKILL_HEADER_HEIGHT,
    paddingBottom: -STATS_ITEM_MARGIN_TOP
  } as ImageStyle,

  VersusAvatarContainerSelf: {
    justifyContent: 'center'
  } as ImageStyle,

  VersusStatContainerTutorial: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingBottom: 20
  } as ViewStyle,

  UserNameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: STATS_USERNAME_HEIGHT,
    paddingHorizontal: 16
  } as ViewStyle,

  VersusImage: {
    height: 26,
    width: 26,
    marginTop: 2
  } as ImageStyle,

  UserNameInnerContainer: {
    flex: 1
  } as ViewStyle,

  UserNameText: {
    fontSize: 12,
    color: colors.palette.black212
  } as TextStyle,

  UserNameTextSelf: {
    fontSize: 12,
    color: colors.palette.black212,
    textAlign: 'right'
  } as TextStyle,

  UserNameTextSelfCenter: {
    fontSize: 12,
    color: colors.palette.black212,
    textAlign: 'center'
  } as TextStyle,

  LocationText: {
    fontSize: 10,
    color: colors.palette.gre7A7,
    marginTop: 2
  } as TextStyle,

  LocationTextSelf: {
    fontSize: 10,
    color: colors.palette.gre7A7,
    marginTop: 2,
    textAlign: 'right'
  } as TextStyle,

  LocationTextSelfCenter: {
    fontSize: 10,
    color: colors.palette.gre7A7,
    marginTop: 2,
    textAlign: 'center'
  } as TextStyle,

  VersusStatsLabelBackgroundSVG: {
    position: 'absolute',
    top: 0,
    left: 0
  } as ImageStyle,

  AppLogoContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 12
  } as ViewStyle,

  LogoStyle: {
    width: 80,
    height: 80 / APP_LOGO_RATIO,
    marginRight: 0
  } as ImageStyle,

  ShareContainer: {
    position: 'absolute',
    top: 16,
    right: 6,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DownloadShareIconContainer: {
    marginRight: 0,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  DownloadIconContainer: {
    marginTop: 4
  } as ViewStyle,

  HeaderIcon: {
    height: 26,
    width: 26
  } as ImageStyle,

  FooterContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginHorizontal: 16,
    height: SKILL_BOARD_HEIGHT,
    marginBottom: SKILL_BOARD_MARGIN_BOTTOM,
    marginTop: SKILL_BOARD_MARGIN_TOP
  } as ViewStyle,

  SkillScoreBoardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  SkillScoreBoardText: {
    fontSize: 12,
    color: colors.palette.blue04
  } as TextStyle,

  Parallelogram: {
    top: -30,
    width: 54,
    height: 40
  } as ViewStyle,

  ParallelogramInner: {
    position: 'absolute',
    left: 0,
    top: 0,
    backgroundColor: colors.palette.white,
    width: 54,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ParallelogramRight: {
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 40,
    borderBottomColor: colors.palette.white,
    top: 0,
    left: -8,
    position: 'absolute'
  } as ViewStyle,

  ParallelogramLeft: {
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 40,
    borderBottomColor: colors.palette.white,
    top: 0,
    right: -8,
    position: 'absolute'
  } as ViewStyle,

  SkillText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: colors.palette.blue04
  } as TextStyle,

  ScoreTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ScoreText: {
    fontWeight: '600',
    fontSize: 10,
    marginRight: 3,
    color: colors.palette.blue04
  } as TextStyle,

  SkillScoreContainerSelf: {
    position: 'absolute',
    top: 8,
    left: 10,
    height: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  SkillScoreContainerSelfText: {
    textAlign: 'left',
    marginRight: 6,
    fontSize: 10,
    color: colors.palette.white
  } as TextStyle

})