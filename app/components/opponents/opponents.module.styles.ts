import { StyleSheet } from 'react-native'
import { colors } from '@poker-shots/theme'
import { fonts } from '@poker-shots/theme'

export const webStyles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 16,
    overflow: 'scroll',
    backgroundColor:'white'
  },
  ToggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    flex: 1,
    paddingHorizontal: 32,
    paddingVertical: 17.5
  },
  ToggleDescText: {
    fontSize: 17,
    fontWeight: '500',
    color: colors.palette.grey909,
    fontFamily: fonts.regular
  },
  ToggleStyle: {
    width: 100
  },
  ToggleTextONStyle: {
    color: colors.palette.white
  },
  ToggleTextOFFStyle: {
    color: colors.palette.white
  },
  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  NoDataText: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.palette.black
  },
  ListItemContainer: {
    marginBottom: 16
  },
  ListContainer: {
    marginTop: 8
  },
  CompareHeader: {
    shadowColor: colors.palette.gray00,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4
  }

})