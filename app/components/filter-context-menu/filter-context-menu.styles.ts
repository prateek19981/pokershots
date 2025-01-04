import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const styles = StyleSheet.create({
  FilterContainer: {
    width: 120,
    height: 36,
    borderWidth: 1,
    borderRadius: 8,
    marginLeft: 10,
    alignItems: 'center',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    flexDirection: 'row',
    borderColor: colors.filterActiveBorderColor,
    backgroundColor: colors.filtersButtonActiveBackgroundColor
  } as ViewStyle,

  FilterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.blue04
  } as TextStyle,

  ArrowStyle: {
    transform: [{ rotate: '-90deg' }],
    marginLeft: 4,
    marginTop: -5
  } as ViewStyle,

  ModalOverlay: {
    flex: 1,
    backgroundColor: colors.shadowBackground
  } as ViewStyle,

  MenuContainer: {
    position: 'absolute',
    left: 10,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    elevation: 5,
    shadowColor: colors.palette.black,
    width: Device.horizontalScale(200),
    top: Device.verticalScale(190),
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4
  } as ViewStyle,

  MenuOption: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderTopWidth: 1,
    borderTopColor: colors.palette.grey05
  } as ViewStyle,

  TopMenuOption: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderTopWidth: 0
  } as ViewStyle,

  MenuText: {
    fontSize: 16,
    color: colors.palette.black
  } as ViewStyle
})
