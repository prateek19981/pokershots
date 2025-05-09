import { colors } from '@poker-shots/theme'
import { getIsWeb } from '@poker-shots/utils'
import { StyleSheet } from 'react-native'
import { fonts } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingLeft: 0,
    paddingRight: 30,
    backgroundColor: colors.palette.white,
    marginTop: getIsWeb() ? 30 : 0
  },
  dateInfo: {
    flex: 1,
    flexDirection: getIsWeb() ? 'row' : 'column',
    gap: 8,
    marginLeft: 16
  },
  toggle: {
    height: 23,
    width: 23,
    borderRadius: 12,
    backgroundColor: colors.palette.white
  },
  title: {
    fontSize: getIsWeb() ? 16 : 14,
    fontWeight: '900',
    color: colors.palette.black
  },
  subtitle: {
    fontSize: getIsWeb() ? 14 : 11,
    color: colors.palette.greyA6A,
    marginTop: getIsWeb() ? 2 : -4,
    fontWeight: '400',
    fontFamily: fonts.regular
  },
  options: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 8
  },
  optionButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 2,
    paddingHorizontal: 2,
    borderRadius: 20,
    marginRight: 8
  },
  optionButtonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: colors.palette.blue04,
    borderRadius: 6
  },
  activeButton: {
    backgroundColor: colors.palette.blue06
  },
  inactiveButton: {
    backgroundColor: colors.palette.greyB0B
  },
  activeOutlineButton: {
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.blueF4
  },
  optionText: {
    fontSize: 11,
    color: colors.palette.white,
    fontWeight: '400',
    paddingHorizontal: 8
  },
  activeText: {
    color: colors.palette.white
  },
  inactiveText: {
    color: colors.palette.white
  },
  optionTextOutline: {
    fontSize: 10,
    color: colors.palette.blue04,
    fontWeight: '500',
    marginLeft: 4
  },
  activeOutlineText: {
    color: colors.palette.blue04,
    marginRight: 2
  }
})
