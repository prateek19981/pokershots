import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const webStyles = StyleSheet.create({
  ShadowContainer: {
    width: '100%'
  },
  CardContainer: {
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'column',
    width: '100%'
  },
  UserInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
    marginBottom: 12,
    position: 'relative',
    height: 24
  },
  UserAvatar: {
    width: 28,
    height: 28,
    borderRadius: 20,
    marginRight: 12,
    flexShrink: 0
  },
  Username: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.palette.black391,
    textTransform: 'capitalize'
  },
  TagContainer: {
    backgroundColor: colors.palette.orange232,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    position: 'absolute',
    right: 0,
    marginTop: 4
  },
  Tag: {
    color: colors.palette.orange671,
    fontSize: 10,
    fontWeight: '500'
  },
  StatsContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 48
  },
  StatItem: {
    alignItems: 'center',
    flex: 1
  },
  StatValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.palette.black391,
    marginBottom: 4,
    textAlign: 'center'
  },
  StatLabel: {
    fontSize: 12,
    color: colors.palette.grey154,
    fontWeight: '500',
    textAlign: 'center'
  },
  VerticalDivider: {
    height: 40,
    width: 1,
    backgroundColor: colors.palette.grey112,
    opacity: 0.2
  },
  HorizontalDivider: {
    height: 1,
    width: '100%',
    backgroundColor: colors.palette.grey112,
    opacity: 0.2,
    justifyContent: 'center',
    marginBottom: 16
  }
})