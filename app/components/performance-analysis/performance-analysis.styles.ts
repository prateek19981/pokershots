import { StyleSheet } from 'react-native'
import { colors } from '../../theme'
import { Device } from '@poker-shots/utils'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1
  },
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  },
  LoaderContainer: {
    flex: 0.9,
    justifyContent: 'center',
    alignItems: 'center'
  },
  ContentContainer: {
    paddingTop: 15
  },
  DragButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: colors.palette.grey221,
    borderRadius: 5
  },
  ButtonText: {
    color: colors.palette.grey147,
    fontWeight: 'bold',
    fontSize: 12
  }
})
