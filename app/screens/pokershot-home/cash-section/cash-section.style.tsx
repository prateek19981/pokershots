import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const styles = StyleSheet.create({
  SummaryContainer: {
    backgroundColor: colors.palette.white,
    width: '100%',
    height: '100%',
    flex: 1
  } as ViewStyle,

  DateSelector: {
    paddingLeft: 16,
    paddingRight: 32
  },

  contentContainerStyle: { paddingBottom: 150 },

  contentContainerStyleForWeb: { flex: 1, height: '100%' },

  TournamentBannerImage: {
    width: 90,
    height: 90,
    marginTop: 10,
    marginRight: 4
  } as ImageStyle,

  TournamentBannerTitle: {
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  TournamentBannerSubTitle: {
    fontSize: 24,
    fontFamily: fonts.bold,
    marginTop: 11
  } as TextStyle,

  EmptyView: {
    height: Device.verticalScale(40),
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  SectionContainer: {
    flex: 1,
    backgroundColor: 'white'
  },

  SectionStyle: {
    height: '100%',
    backgroundColor: colors.palette.white
  }
})
