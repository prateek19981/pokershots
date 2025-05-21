import { colors, fonts } from '@poker-shots/theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device, getIsWeb } from '@poker-shots/utils'

export const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: colors.palette.white,
    flex: 1
  },
  chartContainer: {
    backgroundColor: colors.palette.grayF9
  },
  EmptyListContainer: {
    paddingBottom: 16,
    marginBottom: 16
  },
  DisabledFilterContainer: {
    opacity: Device.isIOS ? 0.1 : 0.4,
    pointerEvents: 'none', // This helps visually indicate it's disabled
    position: 'relative',
    backgroundColor: colors.screenBackgroundColorLow
  },

  InfoBoxTitle: {
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  InfoBoxValue: {
    fontSize: 20,
    fontWeight: '800'
  } as TextStyle,

  CustomContainer: {
    marginRight: 16,
    width: '23.5%'
  },
  HomeDetailsContainer: { flex: 1 },

  FilterContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingVertical: 10,
    paddingLeft: 16,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    position: 'relative',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
    shadowColor: colors.palette.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2 //
  } as ViewStyle,

  SummaryContainer: {
    backgroundColor: colors.palette.white,
    width: '100%'
  },

  HandsContainer: {
    backgroundColor: colors.palette.white
  },

  ItemSeperator: {
    height: Device.verticalScale(20)
  } as ViewStyle,

  ItemSeperatorWeb: {
    height: Device.verticalScale(8) - 5
  } as ViewStyle,

  SessionsList: {
    // gap: 16
  },

  ListComponent: {
    paddingHorizontal: 16
    // paddingTop: 16
  } as ViewStyle,

  HeaderContainer: {
    paddingTop: Device.verticalScale(8),
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    position: 'relative',
    zIndex: 999
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 16,
    fontWeight: '700'
  } as TextStyle,

  FilterButton: {
    borderWidth: 1,
    borderColor: colors.palette.grayBE,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 8,
    paddingVertical: 7,
    borderRadius: 8,
    flexDirection: 'row'
  },

  ActiveFilterButton: {
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.blueF4,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 8,
    flexDirection: 'row'
  },

  FilterEqualizerButton: {
    transform: [{ rotateZ: '90deg' }],
    marginRight: 10,
    color: colors.palette.gre7A7
  },

  ActiveFilterEqualizerButton: {
    color: colors.palette.blue04
  },

  CrossIcon: {
    color: colors.palette.blue04,
    marginLeft: 2
  },

  FilterCountContainer: {
    backgroundColor: colors.palette.blue04,
    paddingHorizontal: 5,
    paddingVertical: 3,
    position: 'absolute',
    top: 6,
    left: 18,
    borderRadius: 12
  },

  FilterCountText: {
    color: colors.palette.white,
    fontSize: 8
  },

  ActiveFilterLabel: {
    color: colors.palette.blue04,
    fontSize: 16,
    fontWeight: '400'
  },

  FilterLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.palette.gre7A7
  },

  ChartHearderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  VerticalChartHearder: {
    width: Device.screenHeight - Device.tabBarHeight - Device.statusBarHeight,
    paddingLeft: 16,
    paddingRight: 30
  },

  HorizontalChartHeader: {
    width: Device.screenWidth,
    paddingHorizontal: 16
  },

  ChartHeaderText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.palette.grey4D5,
    marginVertical: getIsWeb() ? 0 : 18,
    marginBottom: getIsWeb() ? 12 : 0,
    marginTop: getIsWeb() ? 8 : 0
  },

  ChartHeaderSubTextWin: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.palette.green0F
  },

  ChartHeaderSubTextLoss: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.palette.redD5
  },
  IconContainer: {
    marginTop: 15,
    // width: 32,
    height: 32
  },
  Width: {
    width: '100%'
  },

  Padding: {
    paddingTop: 0
  },
  container: {
    zIndex: 100
  },
  ListHeaderContainer: {
    position: 'relative',
    zIndex: 9999
  },
  ExpendedIcon: {
    height: 20,
    width: 20
  } as ImageStyle,
  ChartHeaderContainer: {
    backgroundColor: colors.palette.grayF9,
    paddingVertical: 16,
    justifyContent: 'center'
  },
  evChartHeaderContainer: {
    paddingTop: 0,
    backgroundColor: colors.palette.white
  },
  WebChartHeaderContainer: {
    justifyContent: 'flex-start',
    backgroundColor: colors.palette.grayF9
  },
  verticalHeader: {
    width: Device.screenHeight,
    paddingLeft: Device.statusBarHeight
  },

  sessionDetailsHeader: {
    paddingTop: 0
  },
  gameSessionContainer: {
    flex: 1
  },
  FlatListContainer: {
    marginBottom: 108,
    backgroundColor: colors.palette.white
  },
  StickyHeader: {
    backgroundColor: colors.palette.white
  },
  BorderStyle: {
    width: '100%',
    borderWidth: 0.5,
    height: 0.1,
    borderColor: '#E9E9E9'
  }
})
