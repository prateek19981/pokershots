import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const HAND_SESSION_ITEM_HEIGHT = 178
export const INFO_BOX_HEIGHT = 70
export const INFO_BOX_WIDTH = (Device.screenWidth - 48) / 2

export const styles = StyleSheet.create({
  FilterContainer: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  InfoBoxTitle: {
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle,

  InfoBoxValue: {
    fontSize: 16,
    fontFamily: fonts.bold
  } as TextStyle,

  MainContainer: {
    flex: 1
  },

  Container: {
    height: '100%',
    backgroundColor: colors.palette.grayF9
  } as ViewStyle,

  HandsAndSortButtonContainer: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  HandsText: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.bold
  } as TextStyle,

  Switch: {
    height: 24,
    width: 49
  } as ViewStyle,

  Thumb: {
    height: 20,
    width: 20
  } as ViewStyle,

  FlatListContainer: {
    paddingTop: 10,
    paddingBottom: 100,
    paddingHorizontal: 16
  } as ViewStyle,

  FilterImageItemContainer: {
    paddingLeft: 8
  } as ViewStyle,

  FilterItemImage: {
    height: 16,
    width: 16,
    marginRight: 4
  } as ImageStyle,

  ChildBox: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 8
  } as ViewStyle,

  InfoBoxContinerStyle: {
    padding: 16
  } as ViewStyle
})
