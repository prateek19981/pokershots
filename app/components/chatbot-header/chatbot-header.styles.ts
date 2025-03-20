import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const CAREER_HEADER_HEIGHT = 80

export const styles = StyleSheet.create({
  HeaderContainer: {
    backgroundColor: colors.palette.blue04,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    height: 40,
    paddingHorizontal: 16,
    borderTopLeftRadius: 10
  },

  HeaderTitle: {
    color: colors.palette.white
  }
})
