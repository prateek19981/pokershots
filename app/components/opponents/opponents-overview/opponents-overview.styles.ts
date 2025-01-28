import { StyleSheet } from 'react-native'
import { Device } from '../../../utils/device'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  },

  Title: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 5
  },

  CustomInfoBoxContainerStyle: {
    width: (Device.screenWidth - 60) / 2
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
