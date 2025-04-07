
import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  toggle: {
    height: 23,
    width: 23,
    borderRadius: 12,
    backgroundColor: colors.palette.white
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
  activeButton: {
    backgroundColor: colors.palette.blue06
  },
  optionText: {
    fontSize: 11,
    color: colors.palette.white,
    fontWeight: '400',
    paddingHorizontal: 8
  },
  activeText: {
    color: colors.palette.white
  }
})