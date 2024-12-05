import { colors } from 'app/theme/colors'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.whiteE1,
    backgroundColor: colors.palette.white
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingVertical: 10
  },
  tabText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.palette.greyB0B,
    marginTop: 4
  },
  activeTabText: {
    color: colors.palette.blue04
  },
  activeIndicator: {
    height: 2,
    backgroundColor: colors.palette.blue04,
    width: '60%',
    marginTop: 6,
    borderRadius: 1
  }
})