import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../theme'
import { Device } from '../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    zIndex: 1,
    flexDirection: 'row',
    height: 48,
    alignItems: 'center'
  } as ViewStyle,

  selectedContainer: {
    backgroundColor: colors.palette.blueF4
  },
  selectedTopContainer: {borderTopLeftRadius: 12, borderTopRightRadius: 12},
  selectedBottomContainer: {borderBottomLeftRadius: 12, borderBottomRightRadius: 12},

  ContainerNoViewAll: {
    marginLeft: -16
  } as ViewStyle,

  FilterButtonsScroll: {
    paddingRight: 16,
    paddingLeft: 28
  } as ViewStyle,

  FilterPanelContentContainer: {
    justifyContent: 'flex-start',
    paddingRight: 0,
    marginRight: 0
  } as ViewStyle,

  Margin: {
    marginLeft: -2,
    marginRight: -6,
    marginTop: Device.isAndroid ? -4 : 0
  },

  OverlayFilterButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderCurve: 'continuous',
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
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
    fontWeight: '500'
  } as TextStyle,

  FilterOverlayIcon: {
    marginRight: 6
  },

  ButtonContainer: {
    zIndex: 1
  } as ViewStyle,

  ButtonLeft: {
    overflow: 'hidden',
    backgroundColor: colors.palette.red,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    height: 48,
    justifyContent: 'space-between',
    width: 80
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
    marginRight: 5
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
    fontWeight: '500'
  } as TextStyle,

  TableButtonTitleMain: {
    color: colors.filterInactiveTextColor,
    lineHeight: 17,
    fontSize: 12,
    fontWeight: '500'
  } as TextStyle,

  TableButtonTitleSelected: {
    color: colors.filterActiveTextColor,
    fontSize: 12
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

  DropDownContainer: {
    padding: 0
  } as ViewStyle,

  DropDownContentContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5, // For Android shadow
    width: 160
  } as ViewStyle,

  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  DropDownItem: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(158, 158, 158, 0.24)'
  } as ViewStyle,

  CheckBoxContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
    paddingVertical: 4
  } as ViewStyle,

  SelectionTitle: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.palette.black212,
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
    marginBottom: 5
  },
  InputContainer: {
    flex: 1
  },

  FilterIconStyle: {
    marginRight: 6
  },

  ExpandIcon: {
    marginRight: 16
  }
})
