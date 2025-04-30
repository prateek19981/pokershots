import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  title: {
    color: colors.palette.black212,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 16,
    marginBottom: 16
  },

  ItemTitle: {
    color: colors.palette.blueF7,
    fontSize: 14,
    fontWeight: '500'
  },

  arrowContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center'
  },

  container: {
    paddingVertical: 8,
    paddingHorizontal: 16
  },

  tray: {
    height: 56,
    width: 328,
    backgroundColor: colors.palette.blueF4,
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '100%'
  },

  optionsContainer: {
    flexDirection: 'column',
    gap: 16
  }
})
