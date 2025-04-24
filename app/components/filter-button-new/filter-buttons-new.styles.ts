import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '../../theme'

export const styles = StyleSheet.create({
  Container: {
    zIndex: 1,
    flexDirection: 'row',
    height: 48,
    alignItems: 'center',
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  ContainerNoViewAll: {
    marginLeft: -16
  } as ViewStyle,

  FilterButtonsScroll: {
    paddingRight: 8,
    paddingLeft: 16
  } as ViewStyle,

  FilterPanelContentContainer: {
    justifyContent: 'flex-start',
    paddingRight: 0,
    marginRight: 0
  } as ViewStyle,

  OverlayFilterButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderCurve: 'continuous',
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 7,
    justifyContent: 'center',
    marginRight: 16
  } as ViewStyle,

  FiltersOverlayCountContainer: {
    width: 16,
    height: 16,
    borderRadius: 32,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  NumberOfFiltersContainer: {
    backgroundColor: colors.numberOfFiltersBackgroundColor,
    borderRadius: 32,
    borderCurve: 'continuous'
  } as ViewStyle,

  FilterOverlayIconContainer: {} as ViewStyle,

  NumberOfFiltersText: {
    color: colors.numberOfFiltersTextColor,
    lineHeight: 14,
    fontSize: 12,
    alignSelf: 'center',
    fontFamily: fonts.medium
  } as TextStyle,

  FilterOverlayIcon: {
    marginRight: 6
  },

  ButtonContainer: {
    zIndex: 1
  } as ViewStyle,

  ButtonLeft: {
    overflow: 'hidden',
    backgroundColor: colors.palette.blueEFF,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    height: 48,
    justifyContent: 'space-between',
    width: 80
  } as ViewStyle,

  Triangle: {
    position: 'absolute',
    width: 10,
    height: 48,
    left: 80,
    zIndex: 1,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderRightWidth: 24,
    borderTopWidth: 48,
    borderRightColor: colors.palette.transparent,
    borderTopColor: colors.palette.blueEFF
  } as ViewStyle,

  ButtonBorder: {
    borderRadius: 8,
    borderCurve: 'continuous',
    overflow: 'hidden',
    backgroundColor: colors.filtersButtonBackgroundColor,
    borderWidth: 1,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    justifyContent: 'center'
  } as ViewStyle,

  ButtonBorderNormal: {
    marginRight: 8
  } as ViewStyle,

  ButtonBorderSelected: {
    borderColor: colors.filterActiveBorderColor,
    backgroundColor: colors.filtersButtonActiveBackgroundColor
  } as ViewStyle,

  ButtonBorderNotSelected: {
    borderColor: colors.filterInactiveBorderColor,
    backgroundColor: colors.filtersButtonInactiveBackgroundColor
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.filterInactiveTextColor,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  TableButtonTitleMain: {
    color: colors.filterInactiveTextColor,
    lineHeight: 17,
    fontSize: 12,
    fontFamily: fonts.medium
  } as TextStyle,

  TableButtonTitleSelected: {
    color: colors.filterActiveTextColor,
    fontFamily: fonts.medium,
    fontWeight: '500'
  } as TextStyle,

  TableButtonTitleNotSelected: {
    color: colors.filterInactiveTextColor
  } as TextStyle,

  IconContainer: {
    width: 16
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 3
  },

  DropdownNumberOfFilters: {
    backgroundColor: colors.numberOfFiltersBackgroundColor,
    width: 16,
    height: 16,
    borderRadius: 32,
    borderCurve: 'continuous',
    marginLeft: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },

  DropDownContainer: {} as ViewStyle,

  DropDownContentContainer: {
    // justifyContent: 'flex-start',
    // alignItems: 'flex-start',
  } as ViewStyle,

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  DropDownItem: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: 8
  } as ViewStyle,

  CheckBoxContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
    paddingVertical: 4
  } as ViewStyle,

  SelectionTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginLeft: 8
  } as TextStyle,

  RadioButtonTitleSelected: {
    color: colors.filterActiveTextColor
  } as TextStyle,

  DownArrowIcon: {
    color: colors.filterIconColor
  },

  DownArrowIconBuyin: {
    color: colors.filterIconColor,
    marginLeft: 4
  },

  SearchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 30
  },
  InputStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    marginBottom: 5
  },
  InputContainer: {
    flex: 1
  },

  FilterIconStyle: {
    marginRight: 6
  }
})
