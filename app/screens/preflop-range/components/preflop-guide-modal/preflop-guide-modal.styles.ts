import { blue } from './../../../../../node_modules/react-native-reanimated/src/reanimated2/Colors'
import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

const isWeb = Device.isWeb

export const styles = StyleSheet.create({
  ModalContainer: {
    flex: 1,
    backgroundColor: colors.palette.black05,
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: isWeb ? 360 : '100%'
  } as ViewStyle,

  Backdrop: {
    ...StyleSheet.absoluteFillObject
  },

  ModalContent: {
    backgroundColor: colors.palette.white,
    width: '100%',
    paddingTop: 20,
    paddingBottom: isWeb ? 20 : 50,
    paddingHorizontal: 20,
    flexDirection: 'column',
    gap: isWeb ? 24 : 20,
    borderTopLeftRadius: isWeb ? 0 : 16,
    borderTopRightRadius: isWeb ? 0 : 16
  },

  GuideHeading: {
    color: colors.palette.grey373,
    fontSize: 16,
    fontWeight: isWeb ? 'bold' : '600'
  },

  GuidePoints: {
    color: colors.palette.grey3A3A,
    fontSize: 14,
    lineHeight: 20
  },

  OkayButton: {
    backgroundColor: colors.palette.blue04,
    width: '100%',
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    color: colors.palette.white
  },

  OkayButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontWeight: '500'
  },

  CustomWebHeaderStyles: {
    padding: 16,
    paddingBottom: 0
  },

  CustomModalOverlay: {
    width: '100%',
    justifySelf: 'flex-end'
  },

  CustomModalContainer: {
    width: 'auto'
  }
})
