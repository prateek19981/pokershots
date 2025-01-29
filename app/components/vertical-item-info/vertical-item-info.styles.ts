import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors } from '@poker-shots/theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    width: '50%',
    alignItems: 'center'
  } as ViewStyle,

  IconContainer: {
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    height: 24,
    width: 24,
    marginRight: 8,
    padding: 4
  } as ViewStyle,

  Icon: {
    height: 16,
    width: 16
  } as ImageStyle,

  InformationContainer: {
    justifyContent: 'center'
  } as ViewStyle,

  InformationWrapper: {
    alignContent: 'center',
    display: 'flex',
    flexDirection: 'row'
  } as ViewStyle,

  Information: {
    fontSize: 14,
    lineHeight: 14,
    fontWeight: '600'
  } as TextStyle,

  SubInformation: {
    fontSize: 11,
    lineHeight: 12,
    color: colors.palette.black212,
    fontWeight: '400',
    marginLeft: 2
  } as TextStyle,

  Label: {
    fontSize: 9,
    lineHeight: 9,
    fontWeight: '400',
    color: colors.palette.greyA6A,
    marginTop: 2
  } as TextStyle
})
