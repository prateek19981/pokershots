import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Wrapper: {
    paddingHorizontal: 16,
    width: '100%'
  },
  TableContainer: {
    borderRadius: 16,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.greyF2,
    shadowOffset: {
      width: 1,
      height: 1
    },
    shadowColor: colors.palette.grey1A,
    shadowRadius: 4,
    shadowOpacity: 0.2,
    width: '100%',
    zIndex: -999,
    overflow: 'hidden',
    borderWidth: 1,
    maxHeight: '75vh'
  },
  ScrollContainer: {
    width: '100%',
    height: '100%'
  },
  Table: {
    width: '100%',
    minWidth: 800
  },
  TableHeader: {
    backgroundColor: colors.palette.greyF2
  },
  HeaderCell: {
    padding: 12,
    minWidth: 120
  },
  HeaderCellText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.palette.black212,
    textAlign: 'center'
  },
  StickyHeaderCell: {
    width: 80,
    padding: 12,
    backgroundColor: colors.palette.greyF2
  },
  TableBody: {
    backgroundColor: colors.palette.white
  }
})