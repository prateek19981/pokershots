import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Wrapper: {
    paddingHorizontal: 16,
    width: '100%',
    marginBottom: 32
  },
  ListContainer: {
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
    zIndex: -999
  },
  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  HeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: colors.palette.greyF2,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 18,
    marginBottom: 0,
    width: '93%'
  },
  HeaderColumn: {
    flex: 1,
    fontWeight: '500',
    fontSize: 14,
    color: colors.palette.black,
    textAlign: 'left'
  },
  gameFeatures: {
    flex: 1.5
  },
  HandItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    marginBottom: 0,
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    borderColor: colors.palette.greyE9E,
    borderWidth: 1,
    maxHeight: '50vh' as any,
    paddingTop: 0
  },
  ScrollView: {
    height: '100%',
    maxHeight: '100%',
    scrollbarWidth: 'none' as any
  },
  FlatList: {
    height: '100%',
    maxHeight: '100%',
    scrollbarWidth: 'none' as any
  }
})