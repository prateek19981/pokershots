import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet } from 'react-native'
import { HEADER_HEIGHT } from '../screen-header/screen-header.styles'

const CONTAINER_HEIGHT = HEADER_HEIGHT + (Device.isWeb ? 165 : Device.verticalScale(40)) + 36 + 16

export const styles = StyleSheet.create({
  background: {
    width: '100%',
    resizeMode: 'contain',
    height: CONTAINER_HEIGHT,
    backgroundColor: colors.palette.white
  },
  container: {
    paddingHorizontal: 36,
    paddingVertical: 36,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: Device.isWeb ? 165 : Device.verticalScale(40),
    width: '100%',
    bottom: 24
  },
  profilePicture: {
    width: 70,
    height: 70,
    borderRadius: 30,
    marginRight: 16
  },
  profileContainer: {
    flex: 1,
    flexDirection: 'column',
    gap: 8
  },
  infoContainer: {
    flexDirection: 'row',
    gap: 10
  },
  username: {
    fontSize: 16,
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
    fontSize: 10,
    color: colors.palette.whiteD3
  },
  value: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.palette.greyF2
  },
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent
  },
  IconBack: {
    height: 32,
    width: 32,
    position: 'absolute',
    top: Device.statusBarHeight,
    left: 16
  },

  IconBackHitSlop: {
    top: 44,
    bottom: 44,
    left: 44,
    right: 44
  },

  headerContainerStyle: {
    backgroundColor: colors.palette.transparent
  }
})
