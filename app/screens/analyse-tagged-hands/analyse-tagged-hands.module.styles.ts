import { StyleSheet } from 'react-native'
import { colors } from '@poker-shots/theme'

export const webStyles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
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
    paddingTop: 24,
    paddingHorizontal: 16,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '50%',
    zIndex: 9999
  },
  HandItemContainer: {
    width: '50%'
  },
  HandItemInfoContainer: {
    marginTop: 46,
    width: '50%',
    position: 'relative',
    bottom: 47,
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
    flex: 1
  }

})
