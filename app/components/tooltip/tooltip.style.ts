import { getIsWeb } from '@poker-shots/utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '../../theme'
import { getShadowStyle } from '../custom-shadowed-view/custom-shadowed-view.styles'

export const styles = StyleSheet.create({
  Down: {
    transform: [{ rotate: '180deg' }]
    // backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  Triangle: {
    width: 0,
    height: 0,
    backgroundColor: getIsWeb() ? '#EAEAEA' : colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderBottomWidth: 15,
    borderLeftColor: colors.palette.transparent,
    borderRightColor: colors.palette.transparent,
    borderBottomColor: colors.palette.white
  } as ViewStyle,

  Container: {
    flex: 1
  } as ViewStyle,

  CloseOnlyOnBackdropPressViewWrapper: {
    position: 'absolute'
  } as ViewStyle,

  PointerContainer: {
    position: 'absolute'
  } as ViewStyle,

  ContainerDefaultStyle: {
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    borderRadius: 10,
    padding: 10
  },
  DefaultAbsoluteStyle: {
    position: 'absolute'
  },

  BorderColor: {
    ...getShadowStyle(4),
    elevation: 25
  },
  ExpandIconStyle: {
    transform: [{ rotate: '90deg' }]
  },
  ExpandIconArrowStyle: {
    transform: [{ rotate: '90deg' }],
    top: 103,
    left: 335
  }
})
