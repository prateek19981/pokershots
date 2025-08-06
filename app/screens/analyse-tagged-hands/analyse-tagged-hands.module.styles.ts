import { StyleSheet } from 'react-native'
import { colors } from '@poker-shots/theme'

export const webStyles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
    overflow: 'scroll'
  },

  CustomInfoBoxContainerStyle: {
    width: '23.5%',
    marginRight: 16
  },
  CustomInfoBoxTitleStyle: {
    fontSize: 12,
    fontWeight: '500',
    fontStyle: 'normal'
  },

  ExtendedHeader: {
    padding: 16,
    paddingBottom: 0
  },

  CustomInfoBoxValueStyle: {
    fontSize: 24,
    fontWeight: '700',
    fontStyle: 'normal'
  },
  InfoBoxContinerStyle: {
    marginVertical: 32,
    marginHorizontal: 16
  },
  HandsAndSortButtonContainer: {
    position: 'relative',
    height: 48,
    verticalAlign: 'middle',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    zIndex: 9999,
    backgroundColor: colors.palette.white,
    marginBottom: 16
  },
  HandItemContainer: {
    width: '50%'
  },
  HandItemInfoContainer: {
    width: '50%',
    position: 'relative',
    height: '100%'

  },
  EditIcon: {
    flexDirection: 'row',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: colors.palette.blue1D3,
    borderRadius: 20,
    marginRight: 32
  },
  ItemContainer: {
    flexDirection: 'row',
    maxHeight: '80vh',
    zIndex: 1,
    width: '100%'
  },

  ContentContainerStyle: {
    paddingHorizontal: 16
  },
  fakeLeftPadding: {
    height: 48,
    position: 'absolute',
    left: -16,
    width: 16,
    backgroundColor: colors.palette.white
  },
  fakeRightPadding: {
    height: 48,
    position: 'absolute',
    right: -16,
    width: 16,
    backgroundColor: colors.palette.white
  },
  customHandInfoContainer: { bottom: 0 },
  footerComponentStyle: { left: -16 }

})
