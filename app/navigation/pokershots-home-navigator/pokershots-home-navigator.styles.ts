import { getIsWeb } from './../../utils/common'
import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.whiteE1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  InitialLayout: {
    width: Device.screenWidth,
    height: 100
  },

  Tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingTop: 10
  } as ViewStyle,

  TabRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Center horizontally if needed
    paddingTop: getIsWeb() ? 20 : 0,
    marginTop: getIsWeb() ? 11 : 0
  } as ViewStyle,

  TabText: {
    fontSize: 14,
    marginLeft: 4,
    fontWeight: '600',
    color: colors.palette.greyB0B,
    ...(!getIsWeb() && {
      lineHeight: 20
    })
  } as TextStyle,

  ActiveTabText: {
    color: colors.palette.blue04,
    ...(!getIsWeb() && {
      fontWeight: '900'
    }),
    fontSize: 14
  } as TextStyle,

  ActiveIndicator: {
    height: 2,
    backgroundColor: colors.palette.blue04,
    borderRadius: 1
  } as ViewStyle
})
