import { StyleSheet } from 'react-native'
import { Device } from '../../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  },

  Padding: {
    padding: 0
  },

  Title: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 8
  },

  CustomInfoBoxContainerStyle: {
    width: (Device.screenWidth - 48) / 2
  },

  CustomInfoBoxTitleStyle: {
    fontSize: 10
  },

  CustomInfoBoxValueStyle: {
    fontSize: 16
  },

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
