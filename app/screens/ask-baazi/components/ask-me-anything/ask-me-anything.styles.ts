import { colors } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    padding: 16,
    paddingBottom: Device.isWeb ? 0 : 8,
    // marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyF2,
    backgroundColor: colors.palette.white
  },
  InputContainer: {
    height: 40,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8
  },
  QueryContainer: {
    width: '80%',
    maxWidth: '80%',
    height: 40,
    outlineStyle: 'none', // This removes the focus border on web
    outlineWidth: 0,
    outlineColor: 'transparent'
  },
  ModalContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
    justifyContent: 'flex-end'
  },
  VerifyText: {
    color: colors.palette.grayBE,
    fontSize: 10,
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 8
  },
  Backdrop: {
    ...StyleSheet.absoluteFillObject
  }
})
