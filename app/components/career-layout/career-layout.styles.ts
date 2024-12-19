import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  Container: {
    flex: 1
  } as ViewStyle,

  ScoreContainer: {
    flex: 1,
    marginTop: Device.verticalScale(14),
    backgroundColor: colors.palette.blueF4,
    paddingVertical: Device.horizontalScale(14)
  } as ViewStyle,

  ScoreTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Device.horizontalScale(15)
  } as ViewStyle,

  ImageIcon: {
    width: 30,
    height: 30
  } as ImageStyle,

  ScoreTitle: {
    fontSize: 16,
    marginLeft: 7,
    color: colors.palette.blue04
  } as TextStyle,

  ScoreSubText: {
    fontSize: 12
  } as TextStyle,

  ListContainer: {
  } as ViewStyle,

  FlashListContentContainer: {
    paddingTop: Device.horizontalScale(14),
    paddingRight: Device.horizontalScale(14)
  } as ViewStyle

})