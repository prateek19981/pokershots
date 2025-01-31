import { StyleSheet } from 'react-native'
import { palette } from '../theme'

export const styles = StyleSheet.create({
  rootContainer: { flex: 1 },
  tabBarStyle: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    elevation: 10,
    backgroundColor: palette.blue04,
    borderRadius: 30,
    width: '70%',
    height: 40,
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
    height: 32,
    marginVertical: 4,
    marginHorizontal: 6,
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
    bottom: 0, // Position above the tab bar
    right: '8%', // Position on the right
    width: 40,
    height: 40,
    backgroundColor: palette.blueAFF,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: palette.shadowColor,
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 5 }
  },
  TabBarLabelActiveStyle: {
    fontSize: 12,
    fontWeight: '600'
  },
  TabBarLabelInactiveStyle: {
    fontSize: 12,
    fontWeight: '500'
  }
})
