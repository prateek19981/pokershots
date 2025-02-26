import { colors, fonts } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'
import { Device } from '../../../utils/device'

export const styles = StyleSheet.create({
  UserAvatar: {
    width: 24,
    height: 24
  },
  ShadowContainer: {
    width: '100%'
  },
  CardContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    paddingBottom: 4
  },

  Header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
    paddingHorizontal: 16,
    width: 100
  },

  Avatar: {
    width: 40,
    height: 40,
    borderRadius: 20
  },

  Username: {
    fontSize: 12,
    fontWeight: 'bold',
    flex: 1,
    marginLeft: 8
  },

  TagContainer: {
    backgroundColor: colors.palette.orange232,
    paddingHorizontal: 12,
    paddingVertical: 6 * Device.tableScale,
    borderRadius: 16
  },

  Tag: {
    color: colors.palette.orange671,
    fontSize: 10,
    fontWeight: '500'
  },

  StatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
    paddingHorizontal: 16
  },

  StatItem: {
    flex: 1,
    alignItems: 'center'
  },

  StatValue: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.palette.black391
  },

  StatLabel: {
    fontSize: 10,
    color: colors.palette.grey154,
    marginTop: 4,
    fontWeight: '500'
  },

  HorizontalDivider: {
    height: 1,
    width: 'auto',
    backgroundColor: colors.palette.grey112,
    opacity: 0.2
  },

  VerticalDivider: {
    height: 'auto',
    width: 1,
    backgroundColor: colors.palette.grey112,
    marginVertical: 4,
    opacity: 0.2
  },

  MarginVertical: {
    marginVertical: 4,
    marginHorizontal: 16
  }
})