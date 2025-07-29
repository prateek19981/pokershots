import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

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

  EmptyListContainer: {
    paddingBottom: 16,
    marginBottom: 16
  },

  HandItemContainer: {
    width: '50%',
    backgroundColor: colors.palette.white
  },

  ExtendedHeader: {
    padding: 16,
    paddingBottom: 0
  },

  ItemContainer: {
    flexDirection: 'row',
    maxHeight: '100vh',
    zIndex: 1,
    width: '100%'
  },

  SummaryContainer: {
    backgroundColor: colors.palette.white,
    width: '100%'
  },

  ItemSeperator: {
    height: Device.verticalScale(20)
  } as ViewStyle,

  ListComponent: {
    // paddingHorizontal: Device.horizontalScale(10)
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
    paddingTop: 10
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

  ListHeaderContainer: {
    zIndex: 99999
  },

  BorderStyle: {
    width: '100%',
    borderWidth: 0.5,
    height: 0.1,
    borderColor: colors.palette.greyE9E
  },

  HandsCountContainer: {
    width: '100%',
    zIndex: 9999,
    backgroundColor: colors.palette.white
  },

  CustomHandInfoStyle: {
    bottom: 0,
    marginTop: 10
  },

  stickyHeader: {
    position: 'sticky',
    top: 0,
    backgroundColor: colors.palette.white,
    transition: 'z-index 0.3s ease-in-out'
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  item: {
    width: '19%',
    aspectRatio: 1,
    backgroundColor: colors.palette.greyE9E,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6
  }
})
