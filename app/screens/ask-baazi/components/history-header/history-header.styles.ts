import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.grayF9,
    height: 32,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },

  Title: {
    color: colors.palette.grey646,
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16
  }
})
