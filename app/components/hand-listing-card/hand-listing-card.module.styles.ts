import { colors, fonts } from '@poker-shots/theme'
import { Device } from '@poker-shots/utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  FlexContainerBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,
  ModalInputFocused: {
    borderColor: colors.palette.blue67
  } as ViewStyle,
  ModalHeaderConatiner: {
    justifyContent: 'space-between',
    flexDirection: 'row'
  },

  TopContainer: {
    paddingVertical: Device.horizontalScale(4),
    paddingHorizontal: Device.horizontalScale(8),
    position: 'relative'
  } as ViewStyle,

  GameTypeContainer: { flexDirection: 'row' },

  gameTypeIcon: {
    width: 24,
    height: 24,
    marginRight: 4
  },

  FlexCardsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-evenly'
  } as ViewStyle,

  NewTagContainerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8
  } as ViewStyle,

  IconContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4
  },

  DateContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4
  },
  placeHolderStyles: {
    fontWeight: '500',
    fontSize: 14
  },
  IconStyle: {
    height: 20,
    width: 20
  },

  copyIcon: {
    width: 12,
    height: 20,
    color: colors.palette.gre7A7
  },

  touchableContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  CardsView: {
    alignItems: 'center',
    gap: 16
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

  ReplayButtonIcon: {
    width: 20,
    height: 20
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
    fontWeight: '500',
    color: colors.palette.black212
  } as TextStyle,

  Date: {
    fontSize: 10,
    lineHeight: 13,
    fontWeight: '400',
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
    fontWeight: '600',
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.grey373
  },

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
    paddingVertical: 4,
    flexDirection: 'row'
    // opacity: 0.5
  } as ViewStyle,

  ReplayText: {
    color: colors.palette.white,
    marginLeft: 4,
    fontSize: 12
    // opacity: 0.5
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
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.palette.greyF2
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
    fontWeight: '700',
    color: colors.palette.brown763
  } as TextStyle,

  MainInfo: {
    padding: 16,
    elevation: 2
  } as ViewStyle,

  TagIcon: {
    height: 20,
    width: 20
  } as ImageStyle,

  ModalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 4
  },

  ModalContainer: {
    flex: 1,
    backgroundColor: colors.palette.black05,
    justifyContent: 'flex-end',
    alignItems: 'center'
  },

  ModalContent: {
    backgroundColor: colors.palette.white,
    width: '100%',
    padding: 20,
    flexDirection: 'column',
    gap: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16
  },

  ModalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.palette.black212
  },

  TagsContainer: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap'
  },

  TagHolder: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    width: 'auto',
    color: colors.palette.grey909,
    borderColor: colors.palette.greyE9E
  },

  TagText: {
    fontSize: 12,
    color: colors.palette.grey909
  },

  SelectedTagText: {
    fontSize: 12,
    color: colors.palette.blue04
  },

  CrossIcon: {
    color: colors.palette.blue04,
    fontFamily: fonts.regular
  },

  CloseCrossIcon: {
    fontFamily: fonts.regular
  },

  TagHolderSelected: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.palette.blueF4,
    borderColor: colors.palette.blue04,
    borderWidth: 1,
    height: 32,
    borderRadius: 8,
    padding: 8
  },

  NewTagContainer: {
    flexDirection: 'column'
  },

  NewTagHeading: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.palette.blue04,
    fontStyle: 'normal',
    lineHeight: 24
  },

  ModalInput: {
    borderWidth: 1,
    borderColor: colors.palette.greyCC,
    padding: 12,
    marginBottom: 8,
    borderRadius: 8
  },

  ModalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: 8,
    paddingHorizontal: 16,
    paddingBottom: Device.insetBottom / 2 + 16
  },

  ModalButton: {
    flex: 1,
    backgroundColor: colors.palette.blue04,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 12,
    height: 48,
    borderColor: colors.palette.blue04
  },
  disabledModalButton: {
    flex: 1,
    backgroundColor: colors.palette.greyE9E,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 12,
    height: 48
  },

  EditModal: {
    flex: 1,
    backgroundColor: colors.palette.white,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    height: 48,
    borderWidth: 1,
    color: colors.palette.blue04,
    borderColor: colors.palette.blue04
  },

  BtnCancel: {
    fontSize: 16,
    textAlign: 'center',
    color: colors.palette.blue04,
    borderColor: colors.palette.blue04
  },

  btnDelete: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center'
  },

  ModalButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    textAlign: 'center'
  },
  disabledModalButtonText: {
    color: colors.palette.black,
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '500'
  },
  closeButton: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    backgroundColor: colors.palette.grey05,
    border: 'none',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    padding: 0
  },
  closeButtonText: {
    fontSize: 20,
    color: '#666',
    lineHeight: 1
  },

  SelectedCard: {
    borderWidth: 1,
    borderColor: colors.palette.black18,
    borderRadius: 16,
    backgroundColor: colors.palette.greyF2,
    marginBottom: 16,
    position: 'relative',
    right: 5
  } as ViewStyle,

  SelectedCardArrow: {
    position: 'absolute',
    right: -13,
    top: '50%',
    marginTop: -12,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderTopWidth: 12,
    borderTopColor: 'transparent',
    borderBottomWidth: 12,
    borderBottomColor: 'transparent',
    borderLeftWidth: 16,
    borderLeftColor: colors.palette.black18,
    zIndex: 1,
    transform: [{ scale: '1.255' }]
  } as ViewStyle,

  SelectedCardArrowInner: {
    position: 'absolute',
    right: -10,
    top: '50%',
    marginTop: -10,
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderTopWidth: 10,
    borderTopColor: 'transparent',
    borderBottomWidth: 10,
    borderBottomColor: 'transparent',
    borderLeftWidth: 13,
    borderLeftColor: colors.palette.white,
    zIndex: 2,
    transform: [{ scale: '1.55' }]
  } as ViewStyle,

  DisabledHandReplayStyle: {
    opacity: 0.5
  },

  TagLengthText: {
    alignSelf: 'flex-end',
    color: colors.palette.black,
    fontSize: 10
  }
})
