import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.whiteE1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  Tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingTop: 10
  } as ViewStyle,

  TabText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.palette.greyB0B,
    marginTop: 4
  } as TextStyle,

  ActiveTabText: {
    color: colors.palette.blue04
  } as TextStyle,

  ActiveIndicator: {
    height: 2,
    backgroundColor: colors.palette.blue04,
    width: '60%',
    marginTop: 6,
    borderRadius: 1
  } as ViewStyle
})