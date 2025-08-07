import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  TableRow: {
    display: 'flex',
    borderTopWidth: 0,
    cursor: 'pointer' as any,
    minWidth: 1000,
    flexDirection: 'row',
    paddingleft: 8,
    backgroundColor: colors.palette.white
  },
  TableRowFirst: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  TableCell: {
    flex: 1,
    padding: 12,
    textAlign: 'center',
    minWidth: 0,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyE9E
  },
  TableCellFirst: {
    paddingLeft: 0
  },
  TableCellHovered: {
    backgroundColor: colors.palette.blueF4
  },
  TableCellSticky: {
    position: 'sticky' as any,
    right: 0,
    flex: 1,
    padding: 12,
    backgroundColor: colors.palette.white,
    textAlign: 'center',
    zIndex: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyE9E,
    boxShadow: '-4px 0px 8px -2px rgba(0, 0, 0, 0.1)'
  },
  Label: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.palette.black80
  },
  TableCellText: {
    fontSize: 13,
    color: colors.palette.black,
    width: '80%'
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
  },
  GameTypeContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  TableCellLast: {
    backgroundColor: colors.palette.white,
    paddingRight: 0
  },
  ActionButtons: {
    display: 'flex',
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  TableCellLastRow: {
    borderBottomWidth: 0
  },
  WinnerCell: {
    textAlign: 'left',
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
  } as ViewStyle
})