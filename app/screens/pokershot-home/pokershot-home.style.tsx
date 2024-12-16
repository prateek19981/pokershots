import { palette } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center'
  },
  chart: {
    height: 200
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  toggle: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8
  },
  toggleSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 120,
    height: 35,
    borderRadius: 20,
    padding: 5,
    position: 'relative',
    backgroundColor: palette.lightblue1E
  },
  circle: {
    width: 25,
    height: 25,
    borderRadius: 15,
    backgroundColor: palette.white,
    position: 'absolute',
    top: 5
  },
  circleLeft: {
    left: 5
  },
  circleRight: {
    right: 5
  },
  text: {
    fontSize: 16,
    marginHorizontal: 8
  },
  toggleText: {
    flex: 1,
    textAlign: 'center',
    color: palette.white,
    fontWeight: 'bold',
    fontSize: 14
  }
})