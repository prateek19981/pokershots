import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    height: Device.verticalScale(48),
    backgroundColor: colors.palette.white,
    padding: Device.horizontalScale(10),
    marginVertical: Device.verticalScale(5),
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    shadowOffset: {
      width: 2,
      height: 2
    },
    shadowColor: colors.palette.greyE9E,
    shadowRadius: 4,
    shadowOpacity: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
    zIndex: 4,
    width: '90%',
    gap: 26
  } as ViewStyle,

  Rank: {
    textAlign: 'left'
  } as TextStyle,

  RankSection: {
    width: Device.horizontalScale(40)
  } as ViewStyle,

  TopRanks: {
    width: Device.horizontalScale(34),
    height: Device.horizontalScale(34),
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RankImage: {
    width: 28,
    height: 28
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
    gap: 30,
    alignItems: 'center'
  } as ViewStyle,

  UserName: {
    fontSize: 12
  } as TextStyle,

  StateName: {
    fontSize: 10,
    color: colors.palette.greyA6A
  } as TextStyle,

  SkillScore: {
    color: colors.palette.blue04,
    fontSize: 12
  } as TextStyle
})
