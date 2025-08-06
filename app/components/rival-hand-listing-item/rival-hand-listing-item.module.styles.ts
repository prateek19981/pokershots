import { colors } from '@poker-shots/theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  handItemContainerWrapper: {
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    width: 'max-content' as any,
    paddingRight: 0
  },
  TableRow: {
    paddingVertical: 8,
    display: 'flex',
    borderTopWidth: 0,
    cursor: 'pointer' as any,
    minWidth: 1000,
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    width: 'max-content' as any
  },
  TableRowHovered: {
    backgroundColor: colors.palette.blueF4
  },
  TableCell: {
    flex: 1,
    textAlign: 'center',
    minWidth: 0,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  WinnerCell: {
    textAlign: 'left',
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
  } as ViewStyle,
  TableCellHovered: {
  },
  TableCellSticky: {
    position: 'sticky' as any,
    right: 0,
    flex: 1,
    textAlign: 'center',
    zIndex: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    backgroundColor: colors.palette.white,
    boxShadow: '-4px 0px 8px -2px rgba(0, 0, 0, 0.1)'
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
  }
})