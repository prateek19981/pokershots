import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
    height: 409,
    marginBottom: 150
  },
  text: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '700',
    color: colors.palette.black212,
    textAlign: 'center',
    lineHeight: 24
  },

  copyIcon: {
    width: 172,
    height: 172,
    color: colors.palette.gre7A7
  },
  subText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
    color: colors.palette.grey5B5B,
    textAlign: 'center',
    paddingHorizontal: 16
  }
})
