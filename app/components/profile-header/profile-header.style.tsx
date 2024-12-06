import { colors } from 'app/theme/colors'
import { Device } from 'app/utils/device'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  background: {
    width: '100%',
    resizeMode: 'contain',
    borderBottomRightRadius: 12,
    borderBottomLeftRadius: 12
  },
  container: {
    paddingLeft: 16,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: Device.isWeb ? Device.verticalScale(155) : Device.verticalScale(40)
  },
  profilePicture: {
    width: 72,
    height: 72,
    borderRadius: 30,
    marginRight: 16
  },
  profileContainer: {
    flexDirection: 'column',
    gap: 10
  },
  infoContainer: {
    flexDirection: 'row',
    gap: 10
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.palette.white
  },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 100,
    backgroundColor: colors.palette.black004D,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5
  },
  label: {
    fontSize: 14,
    color: colors.palette.whiteD3
  },
  value: {
    fontSize: 14,
    color: colors.palette.greyF2
  },
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent
  }
})
