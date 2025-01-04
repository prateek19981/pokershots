import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, colors } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  ProgressBarContainer: {} as ViewStyle,

  ShowDownProgressContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginVertical: 6
  } as ViewStyle,

  RowAlignedText: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LabelText: {
    fontSize: 11,
    fontFamily: fonts.medium
  } as TextStyle,

  ValueText: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginHorizontal: 4
  } as TextStyle,

  ShowDownProgressBackground: {
    width: '100%',
    height: 8,
    borderRadius: 100,
    backgroundColor: colors.palette.greyBF
  } as ViewStyle,

  OverlappedShowdownProgress: {
    position: 'absolute',
    height: 8,
    borderRadius: 100,
    width: 0
  }
})
