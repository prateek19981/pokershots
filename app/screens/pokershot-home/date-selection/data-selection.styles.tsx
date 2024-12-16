import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.palette.white
  },
  dateInfo: {
    flex: 1
  },
  toggle: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: colors.palette.white,
  },
  title: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.palette.black,
  },
  subtitle: {
    fontSize: 14,
    color: colors.palette.greyA6A,
    marginTop: 4,
    fontWeight: '400'
  },
  options: {
    flexDirection: 'row',
    alignItems: 'center',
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
    paddingVertical: 3,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: colors.palette.greyA6A,
    borderRadius: 10
  },
  activeButton: {
    backgroundColor: colors.palette.blue06
  },
  inactiveButton: {
    backgroundColor: colors.palette.greyB0B
  },
  activeOutlineButton: {
    borderColor: colors.palette.blue04
  },
  optionText: {
    fontSize: 14,
    color: colors.palette.white,
    fontWeight: '400',
    paddingHorizontal: 3
  },
  activeText: {
    color: colors.palette.white
  },
  inactiveText: {
    color: colors.palette.white
  },
  optionTextOutline: {
    fontSize: 14,
    color: colors.palette.greyB0B,
    fontWeight: 'bold',
    marginLeft: 4
  },
  activeOutlineText: {
    color: colors.palette.blue04
  }
})
