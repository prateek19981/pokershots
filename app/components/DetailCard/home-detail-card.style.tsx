import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  detailsContainer: {
    flex: 1,
    gap: 8,
    justifyContent: 'space-between',
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    paddingBottom: 24,
    shadowColor: colors.palette.grey3E3,
    shadowOffset: {
      width: 0,
      height: 10
    },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 10
  },
  detailCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  containerWithoutStyles: {
    width: Device.screenWidth,
    marginBottom: 0,
    marginHorizontal: 0,
    borderRadius: 0
  },
  heading: {
    fontSize: 26,
    fontWeight: '800'
  },
  childBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignContent: 'center',
    flexWrap: 'wrap',
    marginTop: 8,
    gap: 16
  },
  Value: {
    fontSize: 22 * Device.tableScale
  }
})
