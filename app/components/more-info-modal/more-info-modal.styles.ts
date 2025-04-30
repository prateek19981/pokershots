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
    backgroundColor: colors.palette.white,
    paddingHorizontal: 16,
    paddingBottom: 20,
    maxHeight: Device.screenHeight * 0.9,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden'
  },
  Header: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 20,
    marginBottom: 10
  },

  Row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    flexWrap: 'wrap'
  },
  MenuItem: {
    flexBasis: '48%',
    flexGrow: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 12,
    padding: 10 * Device.tableScale,
    marginVertical: 5 * Device.tableScale,
    shadowColor: colors.palette.black00,
    shadowOpacity: 0.12,
    shadowRadius: 5,
    elevation: 3
  },
  MenuText: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    flexWrap: 'wrap'
  },
  IconContainer: {
    backgroundColor: colors.palette.grey9ff,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8
  }
})
