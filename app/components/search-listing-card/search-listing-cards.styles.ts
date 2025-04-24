import { fonts, colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.palette.white,
    paddingHorizontal: Device.horizontalScale(10),
    paddingVertical: Device.horizontalScale(6),
    marginVertical: Device.verticalScale(4),
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.greyE9E,
    shadowColor: colors.palette.greyE6B,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
    marginHorizontal: 1,
    marginTop: 32
  } as ViewStyle,

  Rank: {
    textAlign: 'left',
    fontSize: 14
  } as TextStyle,

  RankSection: {
    width: Device.horizontalScale(40)
  } as ViewStyle,

  TopRanks: {
    width: Device.horizontalScale(40),
    height: Device.horizontalScale(40),
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RankImage: {
    width: Device.horizontalScale(34),
    height: Device.horizontalScale(34)
  } as ImageStyle,

  AvatarSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'flex-start'
  } as ViewStyle,

  AvatarContainer: {
    width: Device.horizontalScale(34),
    height: Device.horizontalScale(34),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25
  } as ViewStyle,

  UserDetails: {
    flexDirection: 'column',
    gap: 4
  } as ViewStyle,

  AvatarImage: {
    width: Device.horizontalScale(30),
    height: Device.horizontalScale(30)
  } as ImageStyle,

  LeftSection: {
    flexDirection: 'row',
    gap: 22,
    alignItems: 'center'
  } as ViewStyle,

  UserName: {
    fontSize: 12,
    color: colors.palette.grey373
  } as TextStyle,

  StateName: {
    fontSize: 11,
    color: colors.palette.greyA6A
  } as TextStyle,

  SkillScore: {
    color: colors.palette.blue04,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle
})
