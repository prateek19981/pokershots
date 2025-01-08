import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  optionItemContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 6,
    marginVertical: 4
  },
  optionItemText: {
    fontSize: 10,
    padding: 12
  },
  optionCardContainer: {
    minWidth: '35%'
  },
  optionCardContainerTitle: {
    marginBottom: 12
  }
})
