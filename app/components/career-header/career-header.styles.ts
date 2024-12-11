import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const CAREER_HEADER_HEIGHT = 80

export const styles = StyleSheet.create({
  HeaderContainer: {
    backgroundColor: colors.headerColor,
    paddingHorizontal: Device.horizontalScale(12),
    height: CAREER_HEADER_HEIGHT,
    justifyContent: 'center'
  } as ViewStyle,

  HeaderRow: {
    height: '35%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  UserName: {
    fontSize: 14,
    color: colors.palette.white,
    marginLeft: Device.horizontalScale(4)
  } as TextStyle,

  PhoneNoContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  PhoneNo: {
    fontSize: 12,
    marginLeft: Device.horizontalScale(4),
    color: colors.palette.white
  } as TextStyle,

  LoadingDetails: {
    color: colors.palette.white,
    marginLeft: 10,
    height: 14,
    width: 14
  } as ViewStyle,

  LocationContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Location: {
    fontSize: 12,
    marginLeft: Device.horizontalScale(4),
    color: colors.palette.white
  } as TextStyle,

  PlayingStatusContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,

  PlayingStatus: {
    fontSize: 12,
    marginLeft: Device.horizontalScale(4),
    color: colors.palette.white
  } as TextStyle,

  Icons: {
    width: 14,
    height: 14
  } as ImageStyle
})