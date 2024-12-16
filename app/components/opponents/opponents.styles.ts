import { colors } from '@poker-shots/theme';
import { StyleSheet } from 'react-native'

const TOGGLE_WIDTH = 100

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  },

  ListItemContainer: {
    marginHorizontal: 16,
    marginVertical: 3
  },

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ToggleContainer: {
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 18,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.grey221
  },

  ToggleDescText: {
    color: colors.palette.grey147,
    fontSize: 13,
  },

  ToggleStyle: {
    width: TOGGLE_WIDTH,
  },

  ToggleTextONStyle: {
    left: TOGGLE_WIDTH / 4.5,
    color: colors.palette.white
  },

  ToggleTextOFFStyle: {
    left: TOGGLE_WIDTH / 2.5,
    color: colors.palette.white
  },

})
