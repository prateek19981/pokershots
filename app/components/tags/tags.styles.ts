import { getIsWeb } from '@poker-shots/utils';
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  TagsContentContainer: {
    gap: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16
  } as ViewStyle,

  TagItemContainer: {
    borderRadius: 8,
    height: 24,
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingRight: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.greyE9E,
    paddingLeft: 8
  } as ViewStyle,

  TagItemText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
    textAlign: 'center',
    marginLeft: getIsWeb() ? 0 : 4
  } as TextStyle,

  TagImage: {
    height: 16,
    width: 16,
    marginRight: 4
  } as ImageStyle,

  TagsTitleAndIconContainer: {
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TagsIconImage: {
    height: 16,
    width: 16
  } as ImageStyle,

  TagsText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.black212
  } as TextStyle
})
