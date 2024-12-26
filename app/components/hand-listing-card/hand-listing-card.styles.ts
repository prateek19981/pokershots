import { colors } from '@poker-shots/theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  FlexContainerBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  FlexCardsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-evenly'
  } as ViewStyle,

  DateContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4
  },

  bookmarkIcon: {
    height: 20,
    width: 20
  },

  CardsView: {
    alignItems: 'center',
    gap: 8
  } as ViewStyle,

  DoubleCardsView: {
    gap: 14
  } as ViewStyle,

  TripleCardsView: {
    gap: 20
  } as ViewStyle,

  AmountSectionIcon: {
    width: 24,
    height: 24
  } as ImageStyle,

  CustomStyles: {
    marginBottom: 16
  } as ViewStyle,

  CopyIcon: {
    marginLeft: 4
  } as ViewStyle,

  HandId: {
    fontSize: 11,
    lineHeight: 13,
    color: colors.palette.black212
  } as TextStyle,

  Date: {
    fontSize: 10,
    lineHeight: 13,
    color: colors.palette.grey909
  } as TextStyle,

  DividerContainer: {
    overflow: 'hidden',
    height: 2,
    marginVertical: 16
  } as ViewStyle,

  DashedDivider: {
    borderStyle: 'dashed',
    borderWidth: 0.5,
    borderColor: colors.palette.greyD3D
  } as ViewStyle,

  Label: {
    fontSize: 11,
    lineHeight: 13,
    color: colors.palette.grey373
  } as TextStyle,

  GradientLine: {
    width: 0.5,
    height: 65
  } as ViewStyle,

  CardMargin: {} as ViewStyle,

  HandPlayButton: {
    height: 32,
    borderRadius: 8,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.blue100,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    flexDirection: 'row'
  } as ViewStyle,

  ReplayText: {
    color: colors.palette.white,
    marginLeft: 4,
    fontSize: 12
  } as TextStyle,

  SplashText: {
    textAlign: 'center',
    color: colors.palette.brown432,
    fontSize: 10
  } as TextStyle,

  SplashTextAmount: {} as TextStyle,

  VerticalDivider: {
    height: 24,
    width: 1,
    borderRadius: 20,
    backgroundColor: colors.palette.greyE9E
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8
  } as ViewStyle,

  SplashContainer: {
    paddingHorizontal: 4,
    backgroundColor: colors.palette.yellowED,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: colors.palette.brown432,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2
  } as ViewStyle,

  SplashAmount: {
    fontSize: 10,
    color: colors.palette.brown763
  } as TextStyle,

  MainInfo: {
    padding: 16,
    elevation: 2
  } as ViewStyle,

  header: {
    borderWidth: 1,
    height: 80,
    backgroundColor: colors.palette.blue04
  },

  heading: {
    color: colors.palette.white,
    textAlign: 'center',
    paddingTop: 50
  },

  tagContainer: {
    marginTop: 16
  },

  tagItem: {
    alignItems: 'center',
    borderBottomColor: colors.palette.greyE5,
    borderColor: colors.palette.greyE9E,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    height: 64,
    justifyContent: 'space-between',
    margin: 10,
    marginBottom: 6,
    paddingVertical: 8
  },

  tagNameContainer: {
    marginLeft: 6,
    flexDirection: 'row',
    alignItems: 'center'
  },

  tagIcon: {
    height: 20,
    width: 20
  } as ImageStyle,

  tagText: {
    fontSize: 16
  },
  actionContainer: {
    flexDirection: 'row',
    marginRight: 6
  },
  actionButton: {
    marginLeft: 16
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 4
  },
  modalContainer: {
    flex: 1,
    backgroundColor: colors.palette.black05,
    justifyContent: 'flex-end',
    alignItems: 'center'
  },
  modalContent: {
    backgroundColor: colors.palette.white,
    width: '100%',
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16
  },

  modalDelete: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20
  },

  modalBody: {
    marginBottom: 20,
    textAlign: 'center'
  },

  modalInput: {
    borderWidth: 1,
    borderColor: colors.palette.greyCC,
    padding: 12,
    marginBottom: 16,
    borderRadius: 8
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  modalButton: {
    backgroundColor: colors.palette.blue04,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 12,
    width: 156,
    height: 48
  },

  editModal: {
    backgroundColor: colors.palette.white,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 12,
    width: 156,
    height: 48,
    borderWidth: 1,
    color: colors.palette.black
  },

  btncancel: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.palette.black
  },

  btnDelete: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center'
  },

  modalButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center'
  },
  modalCancelBtn: {
    color: colors.palette.black,
    fontSize: 16,
    textAlign: 'center'
  }
})
