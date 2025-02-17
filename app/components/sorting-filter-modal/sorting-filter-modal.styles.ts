import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from '@poker-shots/theme'
import { getShadowStyle } from '../custom-shadowed-view/custom-shadowed-view.styles'
import { Device } from '@poker-shots/utils'

export const MENU_ITEM_HEIGHT = 48

export const makeStyles = (colors: any, isDark: boolean) =>
  StyleSheet.create({
    Flex: {
      flex: 1
    },
    EnableFilterButton: {
      borderRadius: 8,
      backgroundColor: colors.palette.greyF2,
      borderColor: colors.palette.grey70,
      borderWidth: 1,
      marginHorizontal: 8
    } as ViewStyle,

    EnabledTitle: {
      fontSize: 12,
      fontFamily: fonts.medium,
      color: isDark ? colors.palette.whiteEA : colors.palette.grey70,
      marginHorizontal: 4,
      lineHeight: 14,
      marginVertical: -2.7
    } as TextStyle,

    IconContainer: {
      width: 12 + 6
    } as ViewStyle,

    TableRoundButton: {
      marginRight: 6
    } as ViewStyle,

    CheckBoxContainerStyle: {
      backgroundColor: colors.palette.transparent,
      borderWidth: 0,
      margin: 0,
      paddingVertical: 8
    } as ViewStyle,

    HeaderContainer: {
      backgroundColor: colors.palette.white,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingVertical: 16,
      paddingLeft: 16,
      maxHeight: 60,
      ...getShadowStyle()
    } as ViewStyle,

    HeaderText: {
      fontWeight: '500',
      fontSize: 16,
      lineHeight: 21
    },

    IconBack: {
      height: 32,
      width: 32
    } as ViewStyle,

    ItemLeftHeaderContainer: {
      height: 55
    } as ViewStyle,

    ItemCenterHeaderContainer: {
      height: 45
    } as ViewStyle,

    TitleText: {
      fontSize: 16,
      fontFamily: fonts.medium,
      color: colors.palette.white,
      paddingLeft: 4
    } as TextStyle,

    ClearAllButton: {
      fontFamily: fonts.regular,
      color: colors.palette.white,
      fontSize: 14
    } as TextStyle,

    SortAndFilterTitle: {
      fontSize: 16,
      color: colors.palette.black24,
      fontFamily: fonts.medium
    } as TextStyle,

    Container: {
      flex: 1,
      justifyContent: 'flex-end',
      margin: 0
    } as ViewStyle,

    ModalContainer: {
      height: Device.horizontalScale(424),
      backgroundColor: colors.screenBackgroundColorHigh,
      borderTopLeftRadius: 32,
      borderTopRightRadius: 32,
      paddingBottom: 20
    } as ViewStyle,

    BackDropContainer: {
      flex: 5
    } as ViewStyle,

    CloseButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      paddingBottom: 6,
      paddingTop: 15
    } as ViewStyle,

    CloseHandleContainer: {
      backgroundColor: colors.palette.grey9D,
      height: 4,
      width: 32,
      borderRadius: 5,
      alignSelf: 'center'
    } as ViewStyle,

    CheckboxFilterContainer: {
      flex: 1
    } as ViewStyle,

    BuyInFilterContainer: {
      flex: 1,
      marginLeft: 16,
      marginTop: 28
    } as ViewStyle,

    FilterCategory: {
      flexDirection: 'row',
      flex: 1
    } as ViewStyle,

    FilterCategoryValuesContainer: {
      position: 'absolute',
      left: 4,
      width: '42.5%',
      height: 48,
      backgroundColor: colors.palette.redAE
    } as ViewStyle,

    FilterCategoryIndicator: {
      position: 'absolute',
      borderLeftColor: isDark ? colors.palette.white : colors.palette.blue04,
      borderLeftWidth: 4,
      backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.white,
      height: MENU_ITEM_HEIGHT,
      left: 0,
      top: 0,
      width: '100%'
    } as ViewStyle,

    Filter: {
      padding: 8,
      height: MENU_ITEM_HEIGHT,
      justifyContent: 'center'
    } as ViewStyle,

    FilterChecked: {
      backgroundColor: colors.palette.white
    } as ViewStyle,

    FilterOptions: {
      flex: 3,
      backgroundColor: colors.palette.greyF2
    } as ViewStyle,

    FilterTitle: {
      fontSize: 14,
      fontWeight: '500',
      lineHeight: 16,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.whiteEA : colors.palette.grey70,
      marginHorizontal: 5
    } as TextStyle,
    FilterTitleUnchecked: {
      color: colors.palette.grey70
    } as TextStyle,

    SelectedFilterValue: {
      fontSize: 10,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.greyCC : colors.palette.blue04,
      marginHorizontal: 5
    } as TextStyle,

    ApplyFilter: {
      fontSize: 14,
      color: colors.palette.white,
      fontFamily: fonts.medium,
      lineHeight: 42
    } as TextStyle,

    ResetFilter: {
      fontSize: 14,
      color: colors.palette.blue04,
      fontFamily: fonts.medium,
      lineHeight: 42
    },

    FilterResetButton: {
      flex: 1,
      alignItems: 'center'
    } as ViewStyle,

    FilterResetButtonContainer: {
      marginHorizontal: 16
    } as ViewStyle,

    ResetButton: {
      flex: 1,
      height: 45,
      marginRight: 16
    },

    ApplyButton: {
      flex: 1,
      height: 45
    } as ViewStyle,

    ApplyChangesButtonContainer: {
      backgroundColor: colors.palette.blue04,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8
    } as ViewStyle,

    ResetChangesButtonContainer: {
      backgroundColor: colors.palette.white,
      borderWidth: 1,
      borderColor: colors.palette.blue04,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8
    } as ViewStyle,

    FilterOptionsTab: {
      flex: 4,
      borderLeftWidth: 1,
      borderColor: isDark ? colors.palette.grey21 : colors.palette.greyF2
    } as ViewStyle,

    ModalButtonContainer: {
      flexDirection: 'row',
      height: 70,
      justifyContent: 'space-around',
      alignItems: 'center',
      borderTopWidth: 1,
      borderColor: isDark ? colors.palette.grey21 : colors.palette.greyF2,
      marginHorizontal: 16
    } as ViewStyle,

    SelectionTitle: {
      fontSize: 14,
      fontFamily: fonts.regular,
      color: isDark ? colors.palette.whiteEA : colors.palette.black212,
      fontWeight: '400'
    } as TextStyle,

    SelectionContainer: {
      flexDirection: 'row',
      paddingLeft: 16,
      alignItems: 'center',
      height: 49
    } as ViewStyle,

    SelectionBorder: {
      backgroundColor: colors.palette.grey9E,
      width: '100%',
      height: 1,
      opacity: 0.2,
      marginLeft: 24
    },

    UncheckedIcon: {
      height: 16,
      width: 16,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04
    } as ViewStyle,

    PlayersFilterContainer: {
      marginVertical: 11
    } as unknown as ViewStyle,

    PlayersTitle: {
      fontFamily: fonts.regular,
      color: colors.palette.black27,
      fontSize: 14
    } as TextStyle,

    RadioButtonTitleSelected: {
      color: isDark ? colors.palette.whiteEA : colors.palette.grey70
    } as TextStyle,

    RadioButtonUncheckedIcon: {
      borderRadius: 360,
      height: 10,
      width: 10,
      borderWidth: 1,
      borderColor: colors.palette.black27
    } as ViewStyle,

    TableButtonTitle: {
      fontFamily: fonts.regular,
      color: colors.palette.grey9E,
      lineHeight: 16,
      fontSize: 12,
      marginVertical: 5
    } as TextStyle,

    ButtonContainer: {
      borderWidth: 1,
      borderRadius: 6.35,
      borderColor: colors.palette.grey9E,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 7,
      justifyContent: 'center',
      marginRight: 16
    } as ViewStyle,

    UnCheckedIcon: {
      height: 15,
      width: 15,
      borderWidth: 1,
      borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04
    } as ViewStyle,

    BuyInValuesContainer: {
      height: 100
    } as ViewStyle,

    BuyInTitle: {
      fontSize: 13,
      fontFamily: fonts.regular,
      color: colors.palette.grey70
    } as TextStyle,

    BuyInRange: {
      fontSize: 20,
      color: colors.palette.black24,
      fontFamily: fonts.medium,
      marginTop: 10
    } as TextStyle,

    BuyInLabel: {
      fontSize: 11,
      fontFamily: fonts.regular,
      color: colors.palette.grey70
    } as TextStyle,

    SliderContainer: {
      flexDirection: 'row',
      flex: 5,
      marginBottom: 15
    } as ViewStyle,

    SliderContentContainer: {
      flex: 1,
      alignItems: 'flex-start',
      justifyContent: 'center'
    },

    Slider: {
      height: '100%'
    },
    EmptyContainer: {
      flex: 0.5
    } as ViewStyle,

    BuyInLabelContainer: {
      justifyContent: 'space-between',
      flex: 0.8
    } as ViewStyle,

    DisabledButton: {
      flex: 1,
      backgroundColor: colors.palette.greyE9E,
      borderRadius: 8,
      marginLeft: 12,
      height: 48
    },
    DisabledText: {
      color: colors.palette.black,
      fontSize: 14,
      textAlign: 'center'
    }
  })
