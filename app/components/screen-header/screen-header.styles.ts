import { Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '../../theme'
import { Device } from '@baazi-games/rn-utils-device'

export const HEADER_HEIGHT = (Device.isIOS ? 44 : 50) + Device.statusBarHeight

export const styles = StyleSheet.create({
  Container: {
    borderBottomWidth: 0,
    paddingHorizontal: 21,
    borderBottomColor: Device.isSchool ? colors.palette.grey4E4 : colors.palette.white,
    backgroundColor: colors.headerColor,
    paddingTop: Device.statusBarHeight,
    height: HEADER_HEIGHT,
    paddingBottom: 0
  } as ViewStyle,

  IosModalContainer: {
    paddingTop: 0,
    height: 60
  } as ViewStyle,

  ContainerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%'
  } as ViewStyle,

  CenterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LeftContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  IconBack: {
    height: 32,
    width: 32
  } as ViewStyle,

  IconBackHitSlop: {
    top: 44,
    bottom: 44,
    left: 44,
    right: 44
  } as Insets,

  HeaderTitleWidth: {
    width: Device.screenWidth * 0.7
  },

  HeaderTitle: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,
  Wrapper: {
    transform: [{ rotate: '90deg' }],
    position: 'relative',
    width: 300,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16
  }
})
