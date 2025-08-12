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
    justifyContent: 'space-between',
    // width: 207,
    height: 36
  },

  FirstItem: { marginTop: 0 },
  LastItem: { marginBottom: 0 },
  OptionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8
  },
  optionItemText: {
    fontSize: 10,
    color: colors.palette.blueF7,
    fontWeight: '500',
    height: 16
  },
  TagIcon: {
    height: 16,
    width: 16
  },
  optionCardContainer: {
    width: 237,
    borderRadius: 16,
    paddingVertical: 8
  },

  optionCardContainerTitle: {
    color: colors.palette.black212,
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 16
  }
})
