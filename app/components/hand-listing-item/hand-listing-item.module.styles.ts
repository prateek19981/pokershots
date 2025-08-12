import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  handItemContainerWrapper: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyE9E
  },
  handItemContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8
  },
  handDataContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1
  },
  handItemContainerLast: {
    borderBottomWidth: 0
  },
  handItemContainerWrapperHovered: {
    backgroundColor: colors.palette.blueF4
  },
  handItemContainerHovered: {
    backgroundColor: colors.palette.blueF4,
    borderRadius: 8
  },
  handDataItem: {
    flex: 1
  },
  gameFeatures: {
    flex: 1.5
  },
  CardsView: {
    gap: 16
  },
  DoubleCardsView: {
    gap: 14
  },
  LossLabel: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: '500',
    color: colors.palette.redD5,
    marginTop: 2
  } as TextStyle,
  ProfitLabel: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: '500',
    color: colors.palette.green0F,
    marginTop: 2
  } as TextStyle,
  ZeroLabel: {
    fontSize: 12,
    lineHeight: 12,
    fontWeight: '500',
    color: colors.palette.black212,
    marginTop: 2
  } as TextStyle,
  gameTypeIcon: {
    width: 24,
    height: 24,
    marginRight: 4
  },
  GameTypeContainer: {
    flexDirection: 'row'
  },
  Date: {
    fontSize: 12,
    lineHeight: 13,
    fontWeight: '400',
    color: colors.palette.grey909,
    textAlign: 'left',
    width: '70%'
  } as TextStyle,
  HandPlayButton: {
    height: 32,
    borderRadius: 8,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
    flexDirection: 'row'
    // opacity: 0.5
  } as ViewStyle,
  HandPlayButtonHovered: {
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,
  ReplayButtonIcon: {
    width: 30,
    height: 30,
    tintColor: colors.palette.blue100
  } as ImageStyle,
  IconStyle: {
    height: 25,
    width: 25
  },
  ActionButtons: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center'
  },
  tableCardsContainer: {
    width: 100,
    justifyContent: 'center',
    alignItems: 'center'
  }
})