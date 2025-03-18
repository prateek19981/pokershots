import { StyleSheet } from 'react-native'
import { colors } from '@poker-shots/theme'

const styles = StyleSheet.create({
  PerformanceHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.palette.blue67,
    paddingLeft: 32,
    fontFamily: 'Inter'
  },
  performanceTitle: {
    marginHorizontal: 32,
    fontSize: 24,
    fontWeight: '500',
    fontStyle: 'normal',
    color: colors.palette.white
  }
})

export default styles