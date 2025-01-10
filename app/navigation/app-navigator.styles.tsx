import { StyleSheet } from 'react-native'
import { palette } from '../theme'
import { Device } from '@poker-shots/utils'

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
    width: '75%',
    height: 50,
    shadowColor: palette.shadowColor,
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 5 },
    overflow: 'hidden',
    left: '12.5%'
  },
  tabBarIcon: {
    display: 'none'
  },
  separator: {
    width: 1,
    height: '70%',
    backgroundColor: palette.whiteF29,
    marginHorizontal: 8,
    left: -10,
    position: 'absolute'
  },
  tabBarLabelStyle: {
    fontSize: 14,
    color: palette.white,
    marginRight: 5
  },
  tabBarItemStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderRadius: 32,
    height: 42,
    paddingHorizontal: 15,
    marginVertical: 4,
    marginHorizontal: 8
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
    right: 16, // Position on the right
    width: 50,
    height: 50,
    backgroundColor: palette.blueAFF,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: palette.shadowColor,
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 5 }
  }
})
