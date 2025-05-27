import { colors, fonts } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'
import { getShadowStyle } from '../../../components/custom-shadowed-view/custom-shadowed-view.styles'
import { Device } from '../../../utils/device'

const TOGGLE_WIDTH = 60

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: colors.palette.white
  },
  containerExpanded: {
    paddingVertical: 0,
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white
  },
  disabledEvChart: {
    opacity: 0.2
  },
  extendedConatiner: {
    borderTopColor: colors.palette.grayBE4,
    borderTopWidth: 1
  },

  fullScreenContainer: {
    width: Device.screenHeight - 30,
    marginTop: 16
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.palette.black00,
    marginRight: 4
  },
  subtitle: {
    fontSize: 10,
    color: colors.palette.gre7A7,
    fontWeight: '400',
    marginTop: 4
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  fullScreenSwitchContainer: {
    marginRight: 72
  },
  icon: {
    marginLeft: 8
  },
  bottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    display: 'flex',
    gap: 20
  },
  extendedBottomSection: {
    // justifyContent: 'flex-end'
  },
  buttonGroupContainer: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 10,
    borderColor: colors.transparent,
    gap: 10
  },
  toggleButton: {
    borderWidth: 1,
    borderColor: colors.palette.grayBE,
    justifyContent: 'center',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  activeButton: {
    backgroundColor: colors.palette.blue2SK,
    borderColor: colors.palette.blueC67
  },
  disabledButton: {
    borderColor: colors.palette.blueF8
  },
  buttonText: {
    color: colors.palette.gre7A7,
    fontSize: 10,
    fontWeight: '600'
  },
  activeButtonText: {
    fontSize: 10,
    color: colors.palette.blueC67,
    fontWeight: '600'
  },
  disabledButtonText: {
    color: colors.palette.blue04,
    fontWeight: '500'
  },
  evChartToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  evChartText: {
    fontSize: 14,
    color: colors.palette.black80
  },
  evChartCheckbox: {
    padding: 0,
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
    paddingVertical: 8,
    marginRight: 0
  },
  wrapperStyle: {
    marginRight: 0
  },
  InfoText: {
    fontFamily: fonts.medium,
    fontWeight: '500',
    fontSize: 12,
    color: colors.palette.black212,
    padding: 0,
    lineHeight: 18
  },
  InfoView: {
    width: 160,
    height: 'auto',
    backgroundColor: colors.palette.white,
    elevation: 3,
    ...getShadowStyle(4)
  },
  ToggleStyle: {
    width: TOGGLE_WIDTH
  },
  ToggleTextONStyle: {
    left: (TOGGLE_WIDTH / 5) * Device.tableScale,
    color: colors.palette.white,
    fontSize: 11
  },

  ToggleTextOFFStyle: {
    left: (TOGGLE_WIDTH / 1.6) * Device.tableScale,
    color: colors.palette.white,
    fontSize: 11
  },
  expandedBottomConatiner: {
    marginRight: 48
  },
  rightContainer: {
    flexDirection: 'row',
    gap: 16,
    marginRight: 48
  },
  flex: {
    gap: 722,
    flexDirection: 'row'
  },

  handsText: {
    fontSize: 10,
    color: colors.palette.blueC67,
    fontWeight: '600'
  },

  btnView: {
    borderWidth: 1,
    borderColor: colors.palette.grayF1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8
  },

  peakProfit: {
    flexDirection: 'row'
  },

  peakProfitLabel: {
    color: colors.palette.grey5B5B,
    fontSize: 14
  },

  peakProfitValue: {
    color: colors.palette.black00,
    fontWeight: '600',
    fontSize: 14
  }
})
