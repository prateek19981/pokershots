import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const HAND_SESSION_ITEM_HEGHT = 178
export const INFO_BOX_HEIGHT = 68
export const INFO_BOX_WIDTH = (Device.screenWidth - 48) / 2

export const styles = StyleSheet.create({
  FilterContainer: {
    backgroundColor: colors.palette.white,
    minHeight: 62,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  InfoBoxTitle: {
    fontSize: 10,
    fontFamily: fonts.regular,
    fontWeight: '400'
  } as TextStyle,

  InfoBoxValue: {
    fontSize: 16,
    fontFamily: fonts.bold,
    fontWeight: '700',
    lineHeight: 20
  } as TextStyle,

  MainContainer: {
    flex: 1
  },

  Container: {
    flex: 1,
    backgroundColor: colors.palette.grayF9,
    overflow: 'scroll'
  } as ViewStyle,

  ReorderModalConatiner: {
    flex: 1,
    backgroundColor: colors.palette.white
  },

  HandsAndSortButtonContainer: {
    padding: Device.verticalScale(8),
    paddingHorizontal: 8,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.grayF9
  } as ViewStyle,

  HandsText: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.bold,
    fontWeight: '700',
    marginLeft: 1
  } as TextStyle,

  Switch: {
    height: 24,
    width: 49
  } as ViewStyle,

  Thumb: {
    height: 20,
    width: 20
  } as ViewStyle,

  EditIcon: {
    flexDirection: 'row',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: colors.palette.blue1D3,
    borderRadius: 20
  },

  EditIconText: {
    color: colors.palette.white,
    fontSize: 12,
    fontWeight: '500'
  },
  LastItemContainer: {
    marginBottom: 50,
    paddingBottom: 100
  },

  RivalLastItemContainer: {
    marginBottom: 50,
    paddingBottom: 100
  },

  FlatListContainer: {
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
  } as ViewStyle,

  EmptyComponent: {
    marginBottom: 16
  }
})
