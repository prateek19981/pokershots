import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet } from 'react-native'
import { HEADER_HEIGHT } from '../screen-header/screen-header.styles'

const CONTAINER_HEIGHT = HEADER_HEIGHT + (Device.isWeb ? 165 : Device.verticalScale(40)) + 36 + 16

export const styles = StyleSheet.create({
  animatedContainer: {
    width: '100%',
    overflow: 'hidden'
  },
  background: {
    width: '100%',
    resizeMode: 'contain',
    minHeight: CONTAINER_HEIGHT,
    backgroundColor: colors.palette.white
  },
  container: {
    paddingHorizontal: 36,
    paddingTop: 16,
    paddingBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '100%'

    // uncomment this styles when pokershot is from bottom tab bar
    // paddingTop: HEADER_HEIGHT,
    // minHeight: Device.isWeb ? 165 : Device.verticalScale(40)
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
    flexDirection: 'row'
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.palette.white
  },
  pill: {
    paddingLeft: 8,
    paddingRight: 4,
    paddingVertical: 4,
    borderRadius: 100,
    backgroundColor: colors.palette.black004D,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  label: {
    fontSize: 10,
    color: colors.palette.whiteD3,
    marginRight: 4
  },
  seprator: {
    height: 16,
    width: 1,
    backgroundColor: colors.palette.grey373,
    marginHorizontal: 8
  },
  arrowContainer: {
    padding: 2.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.grey08,
    transform: [
      {
        rotate: '180deg'
      }
    ],
    borderRadius: 100,
    marginLeft: 8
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
    borderTopColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderLeftColor: colors.palette.transparent
    // borderRadius: 1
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
  },

  noChangeTriangleContainer: {
    flexDirection: 'row',
    width: 22
  },

  negativeChangeTriangle: {
    transform: [{ rotate: '180deg' }]
  },
  noChangeTriangle: {
    transform: [{ rotate: '180deg' }],
    left: -8
  }
})
