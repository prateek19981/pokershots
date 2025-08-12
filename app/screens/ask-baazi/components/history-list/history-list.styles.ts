import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'column',
    gap: 16
  },
  RegularChatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    shadowColor: 'rgb(0, 0, 0)',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    shadowOpacity: 0.1,
    elevation: 10
  },
  ListItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    maxWidth: '70%'
  },
  ListItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  Time: {
    fontSize: 10,
    fontWeight: '400',
    color: colors.palette.grey909
  },
  Question: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.palette.black212
  },
  Response: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.palette.black80
  },
  ProfitLossText: {
    fontSize: 10,
    fontWeight: '400',
    color: colors.palette.grey909,
    textAlign: 'right'
  },
  HistoryBottomSheetContainer: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: Device.insetBottom || 60,
    marginBottom: 100,
    paddingHorizontal: 16,
    flexDirection: 'column',
    gap: 16
  },
  ChatCardView: {
    flexDirection: 'column',
    gap: 4
  }
})
