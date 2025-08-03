import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  TableCell: {
    padding: 12,
    minWidth: 120
  },
  Label: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.palette.black80
  },
  TableCellText: {
    fontSize: 13,
    color: colors.palette.black
  },
  CardContainer: {
    display: 'flex',
    justifyContent: 'center'
  },
  StickyTableCell: {
    width: 80,
    padding: 12,
    backgroundColor: colors.palette.white
  },
  HandPlayButton: {
    height: 32,
    borderRadius: 8,
    borderColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
    flexDirection: 'row'
  },
  ReplayButtonIcon: {
    width: 30,
    height: 30,
    tintColor: colors.palette.blue100
  },
  BookmarkButton: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4
  },
  BookmarkIcon: {
    height: 25,
    width: 25
  },
  gameTypeIcon: {
    width: 24,
    height: 24,
    marginRight: 4
  },
  GroupedCoins: {
    width: 24,
    height: 24
  }
})