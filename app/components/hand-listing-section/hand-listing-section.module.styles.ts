import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Wrapper: {
    paddingHorizontal: 16,
    width: '100%'
  },
  ListContainer: {
    borderRadius: 16,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.blueF4,
    shadowOffset: {
      width: 1,
      height: 1
    },
    shadowColor: colors.palette.grey1A,
    shadowRadius: 4,
    shadowOpacity: 0.2,
    width: '100%',
    zIndex: -999
  },
  HeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.blueF4,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 18,
    marginBottom: 0,
    width: '95%'
  },
  HeaderColumn: {
    flex: 1,
    fontWeight: '500',
    fontSize: 14,
    color: colors.palette.black,
    textAlign: 'left'
  },
  HandItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
    marginBottom: 0,
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    borderColor: colors.palette.greyE9E,
    borderWidth: 1,
    maxHeight: '50vh'
  },
  ScrollView: {
    height: '100%',
    maxHeight: '100%'
  },
  FlatList: {
    height: '100%',
    maxHeight: '100%'
  }
})