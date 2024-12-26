import { Device } from '@baazi-games/rn-utils-device'
import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

// Styles
export const styles = StyleSheet.create({
  ModalContainerStyle: {
    flex: 1,
    justifyContent: 'flex-end'
  },
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
    maxHeight: Device.screenHeight * 0.9,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden'
  },
  Header: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 10
  },
  Row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  MenuItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 12,
    padding: 16,
    margin: 5,
    shadowColor: colors.palette.black00,
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3
  },
  MenuText: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: '500'
  }
})
