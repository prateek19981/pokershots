import { colors } from '@poker-shots/theme'
import { Dimensions, StyleSheet, ViewStyle } from 'react-native'

const windowHeight = Dimensions.get('window').height

export const makeStyles = (dynamicHeight = 0.6) => StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end'
  },
  Container: {
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.whiteO1,
    borderWidth: 1,
    maxHeight: windowHeight * dynamicHeight
  } as ViewStyle,
  ModalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 4,
    marginBottom: 16
  },

  SelectionBorder: {
    backgroundColor: colors.palette.grey9E,
    height: 1,
    opacity: 0.2,
    marginHorizontal: 8,
    marginVertical: 16
  },
  ModalTitle: {
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 24,
    color: colors.palette.black212
  },
  flashListContent: {
    paddingBottom: 20
  },
  itemContainer: {
    paddingHorizontal: 16,
    backgroundColor: colors.palette.blueF4
  },
  firstItem: {
    paddingTop: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  lastItem: {
    marginBottom: 0,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingBottom: 16
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    color: colors.palette.black212
  },
  itemDescription: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.palette.gre7A7,
    lineHeight: 20
  },
  valueText: {
    fontSize: 24,
    fontWeight: 'bold'
  }
})
