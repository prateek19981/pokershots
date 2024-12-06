import { colors } from 'app/theme/colors'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  mainContainer: {
    flex: 1
  },

  FilterContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingVertical: 5
  },

  SummaryContainer: {
    backgroundColor: colors.palette.white,
    width: '100%'
  }

})
