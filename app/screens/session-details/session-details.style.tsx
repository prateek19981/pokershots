import { colors, palette } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

const HAND_HISTORY_LIST_PADDING_BOTTOM = 100
export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white
  },

  ActiveFilterText: {
    color: colors.palette.blue67,
    fontWeight: '500'
  },

  SessionContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    padding: 16
  },

  HandItemContainer: {
    width: '50%',
    height: 600
  },

  ExtendedHeader: {
    padding: 16,
    paddingBottom: 0
  },

  ItemContainer: {
    flexDirection: 'row',
    flex: 1
  },

  SummaryContainer: {
    backgroundColor: colors.palette.white,
    width: '100%'
  },

  ItemSeperator: {
    height: Device.verticalScale(20)
  } as ViewStyle,

  ListComponent: {
    paddingHorizontal: Device.horizontalScale(10)
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  WebHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    width: '50%',
    zIndex: 9999
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.palette.black212,
    lineHeight: 19
  } as TextStyle,

  FilterButton: {
    height: 32,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    backgroundColor: colors.palette.greyF2,
    borderRadius: 8,
    borderColor: colors.palette.greyBDB
  },

  ActiveFilterButton: {
    height: 32,
    paddingHorizontal: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8,
    borderColor: colors.palette.blueC67
  },

  FilterTitle: {
    color: colors.palette.black,
    fontSize: 12,
    fontWeight: '400',
    marginRight: 3
  },

  FlatListContainer: {
    paddingTop: 10,
    paddingBottom: HAND_HISTORY_LIST_PADDING_BOTTOM
  } as ViewStyle,

  shimmerContainerStyles: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: colors.palette.white,
    marginBottom: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: 16
  },

  shimmerColStyles: {
    flexDirection: 'column',
    gap: 16
  },

  shimmerInnerContainer: {
    height: 87,
    width: Device.screenWidth - 48,
    borderRadius: 8
  },

  HandListItem: {
    paddingHorizontal: 16
  },

  LastItemContainer: {
    marginBottom: 50,
    paddingBottom: 100
  },

  ListHeaderContainer: {
    zIndex: 99999
  }
})
