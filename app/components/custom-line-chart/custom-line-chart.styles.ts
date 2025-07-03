import { colors } from '@poker-shots/theme'
import { getIsWeb } from '@poker-shots/utils'
import { StyleSheet } from 'react-native'
export const styles = StyleSheet.create({
  textStyle: {
    fontSize: 10,
    fontWeight: '600'
  },
  contentContainerStyle: {
    alignItems: 'center'
  },
  containerStyles: {
    marginBottom: 16,
    marginTop: 6
  },

  YAxisStyles: {
    position: 'absolute',
    flex: 1,
    left: 0,
    zIndex: 1,
    width: 40,
    height: getIsWeb() ? 220 : '100%',
    backgroundColor: colors.palette.grayF9,
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingRight: 4,
    paddingLeft: 4,
    paddingTop: 8,
    paddingBottom: 36
  },
  YAxisLabels: { textAlign: 'right', fontSize: 8, color: colors.palette.blackT80 },

  RootContainer: {
    flex: 1
  }
})
