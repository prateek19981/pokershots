import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  optionItemContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 6,
    marginVertical: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  optionItemText: {
    fontSize: 10
  },
  optionCardContainer: {
    minWidth: '100%',
    padding: 15
  },
  optionCardContainerTitle: {
    color: colors.palette.black212,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 24,
    marginBottom: 16
  }
})
