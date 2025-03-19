import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'
import { Device } from '../../utils/device'

const TOGGLE_WIDTH = 85

export const styles = StyleSheet.create({
  Container: {
    marginBottom: Device.getSafeAreaInsets().bottom + 80 * Device.tableScale
  },

  ListItemContainer: {
    marginHorizontal: 16,
    marginVertical: 10
  },

  LoaderContainer: {
    flex: 0.9,
    justifyContent: 'center',
    alignItems: 'center'
  },

  NoDataText: {
    color: colors.palette.grey909,
    fontSize: 12
  },

  ToggleContainer: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 18,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.grey221
  },

  ToggleDescText: {
    color: colors.palette.grey147,
    fontSize: 12
  },

  ToggleStyle: {
    width: TOGGLE_WIDTH
  },

  ToggleTextONStyle: {
    left: (TOGGLE_WIDTH / 6) * Device.tableScale,
    color: colors.palette.white
  },

  ToggleTextOFFStyle: {
    left: (TOGGLE_WIDTH / 2.6) * Device.tableScale,
    color: colors.palette.white
  },
  ListContainer: {}
})
