import { StyleSheet } from 'react-native'
import { colors, palette } from '../theme'
import { Device } from '../utils/device'

export const styles = StyleSheet.create({
  rootContainer: { flex: 1, flexDirection: 'row' },
  tabBarStyle: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    elevation: 10,
    marginBottom: 32,
    backgroundColor: palette.blue04,
    borderRadius: 30,
    width: '70%',
    height: 40 * Device.tableScale,
    shadowColor: palette.shadowColor,
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 5 },
    overflow: 'hidden',
    left: '8%'
  },
  tabBarIcon: {
    display: 'none'
  },
  separator: {
    width: 1,
    height: '70%',
    backgroundColor: palette.whiteF29,
    marginHorizontal: 8,
    left: -12,
    position: 'absolute'
  },
  tabBarLabelStyle: {
    fontSize: 12,
    fontWeight: '500',
    color: palette.white,
    marginRight: 5
  },
  tabBarItemStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 16,
    height: 32 * Device.tableScale,
    marginVertical: 4 * Device.tableScale,
    marginHorizontal: 6 * Device.tableScale,
    flex: 1
  },
  activeTab: {
    backgroundColor: palette.white
  },
  inactiveTab: {
    backgroundColor: palette.transparent
  },
  helpButton: {
    position: 'absolute',
    bottom: Device.isWeb ? -68 : 0, // Position above the tab bar
    right: Device.isWeb ? '2%' : '8%', // Position on the right,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Device.isWeb ? 8 : 0,
    paddingHorizontal: Device.isWeb ? 8 : 0,
    backgroundColor: Device.isWeb ? palette.white : 'transparent',
    paddingVertical: Device.isWeb ? 8 : 0,
    borderRadius: Device.isWeb ? 80 : 0,
    elevation: 10,
    shadowColor: palette.shadowColor,
    shadowOpacity: 0.2,
    shadowRadius: 5,
    zIndex: 999,
    shadowOffset: { width: 0, height: 5 },
    marginRight: 10
  },

  helpButtonIcon: {
    backgroundColor: palette.transparent,
    width: 40,
    height: 40 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30
  },

  helpButtonText: {
    color: palette.black,
    fontSize: 14,
    fontWeight: '600'
  },

  TabBarLabelActiveStyle: {
    fontSize: 12,
    fontWeight: '600'
  },
  TabBarLabelInactiveStyle: {
    fontSize: 12,
    fontWeight: '500'
  },
  TabBarRemovalStyle: {
    display: 'none'
  },
  webContainer: {
    flexDirection: 'row'
  },
  mainContainer: {
    flex: 1,
    flexDirection: 'row'
  },
  Chatbot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 350, // You can adjust width as needed
    maxHeight: 628, // You can adjust max height as needed
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
    zIndex: 1000,
    backgroundColor: '#fff' // Use your app's background color
  },
  nonHoveredDesktopSensei: {
    width: 110,
    height: 56,
    // position: 'relative',
    bottom: -68
    // marginRight: 5
  },
  lottieViewWrapper: {
    elevation: 10,
    shadowColor: palette.shadowColor,
    shadowOpacity: 0.2,
    shadowRadius: 5,
    zIndex: 999,
    borderRadius: Device.isWeb ? 80 : 0,
    shadowOffset: { width: 0, height: 5 }
  },
  handInfoVariant: {
    backgroundColor: colors.palette.transparent,
    position: 'absolute',
    top: 207,
    zIndex: 9999,
    left: 322
  }
})
