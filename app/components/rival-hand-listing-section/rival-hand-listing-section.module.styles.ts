import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Wrapper: {
    paddingHorizontal: 16,
    width: '100%'
  },
  TableHeader: {
    backgroundColor: colors.palette.greyF2,
    position: 'sticky' as any,
    top: 0,
    zIndex: 10,
    minWidth: 1000,
    flexDirection: 'row',
    paddingHorizontal: 12
  },
  TableHeaderCell: {
    padding: 12,
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
    color: colors.palette.black212,
    backgroundColor: colors.palette.greyF2,
    position: 'sticky' as any,
    top: 0,
    zIndex: 10,
    minWidth: 0,
    overflow: 'hidden',
    flex: 1
  },
  TableHeaderCellSticky: {
    position: 'sticky' as any,
    right: 0,
    top: 0,
    width: 100,
    padding: 12,
    paddingRight: 0,
    backgroundColor: colors.palette.greyF2,
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
    color: colors.palette.black212,
    zIndex: 10,
    boxShadow: '-4px 0px 8px -2px rgba(0, 0, 0, 0.1)',
    minWidth: 100,
    overflow: 'hidden',
    flexShrink: 0,
    flex: 1
  },
  TableBody: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyE9E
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
    maxHeight: '75vh' as any
  },
  ScrollContainer: {
    overflowX: 'auto',
    overflowY: 'auto',
    width: '100%',
    height: '65vh' as any,
    position: 'relative'
  },
  ScrollContainerContent: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: 800,
    width: '100%'
  },
  TableFooter: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    width: '100%',
    backgroundColor: colors.palette.white,
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyE9E
  },
  TableSentinel: {
    height: 1,
    width: '100%'
  },
  Table: {
    width: '100%',
    minWidth: 800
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
  }
})