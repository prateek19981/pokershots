import { blue } from './../../../../../node_modules/react-native-reanimated/src/reanimated2/Colors'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

const MODAL_HEIGHT = Device.screenHeight * 0.45
const isWeb = Device.isWeb

export const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyF2
  } as ViewStyle,

  ContainerWeb: {
    height: 330,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  HeaderText: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    fontWeight: '500'
  } as TextStyle,

  Container: {
    height: MODAL_HEIGHT,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  CustomModalOverlay: {
    width: '100%',
    justifySelf: 'flex-end'
  },

  CustomModlaContainer: {
    width: 'auto'
  },

  FilterContainer: {
    flexGrow: 0,
    marginTop: isWeb ? 0 : 12
  } as ViewStyle,

  PreflopActionsContainer: {
    marginVertical: 16,
    paddingHorizontal: 16
  } as ViewStyle,

  PreflopActionsContainerWeb: {
    marginVertical: 4,
    paddingHorizontal: 16,
    marginTop: 16

  },

  WebFilterContainer: {
    marginTop: 8

  },

  PreflopActionsHeading: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.black212
  } as TextStyle,

  PreflopActionsItemContainer: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  PreflopActionItem: {
    flexDirection: 'row'
  } as ViewStyle,

  PreflopActionItemValue: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    textAlign: 'center'
  } as TextStyle,

  PreflopActionItemKey: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.greyA6A,
    marginTop: 4
  } as TextStyle,

  PreflopActionItemLineBreak: {
    height: 22,
    width: 1,
    backgroundColor: colors.palette.greyE9E,
    marginTop: 6,
    marginLeft: 22
  } as ViewStyle,

  PreflopActionSubTextContainer: {
    flexDirection: 'row',
    marginTop: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.greyF2,
    paddingVertical: 5,
    borderRadius: 20
  } as ViewStyle,

  PreflopActionSubTextContainerWeb: {
    marginBottom: 16

  } as ViewStyle,
  PreflopActionSubText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.blue04
  } as TextStyle,

  PreflopActionSubTextBold: {
    fontFamily: fonts.bold
  } as TextStyle,

  LineBreak: {
    height: 1,
    backgroundColor: colors.palette.greyE9E,
    marginHorizontal: 16
  } as ViewStyle,

  Padding: {
    paddingLeft: 16
  },

  TitleStyle: {
    fontSize: 10
  },
  customheaderWebStyles: {
    backgroundColor: colors.palette.white,
    justifyContent: 'flex-start',
    paddingTop: 9,
    paddingBottom: 4

  },
  customHeaderTitleStyles: {
    color: colors.palette.black212,
    marginLeft: 16,
    height: 32,
    display: 'flex',
    alignItems: 'center',
    fontSize: 16,
    fontWeight: '500'
  }

})
