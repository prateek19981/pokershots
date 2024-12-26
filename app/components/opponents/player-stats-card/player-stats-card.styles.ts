import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  UserAvatar: {
    width: 30,
    height: 30
  },
  CardContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
    borderRadius: 12,
    paddingVertical: 16,
    marginVertical: 8,
    shadowColor: colors.palette.black00,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 3
  },

  Header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
    paddingHorizontal: 16
  },

  Avatar: {
    width: 40,
    height: 40,
    borderRadius: 20
  },

  Username: {
    fontSize: 13,
    fontWeight: 'bold',
    flex: 1,
    marginLeft: 8
  },

  TagContainer: {
    backgroundColor: colors.palette.orange232,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16
  },

  Tag: {
    color: colors.palette.orange671,
    fontSize: 10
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
    fontSize: 15,
    color: colors.palette.black391
  },

  StatLabel: {
    fontSize: 11,
    color: colors.palette.grey154,
    marginTop: 4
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
