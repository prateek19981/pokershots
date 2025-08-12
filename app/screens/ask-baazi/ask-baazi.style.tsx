import { colors } from '@poker-shots/theme'
import { Device, getIsWeb } from '@poker-shots/utils'
import { StyleSheet } from 'react-native'

export const HEADER_HEIGHT = (Device.isIOS ? 44 : 50) + Device.statusBarHeight
const CONTAINER_HEIGHT = HEADER_HEIGHT + (Device.isWeb ? 165 : Device.verticalScale(40)) + 36 + 16
const SENSEI_BANNER_ASPECT_RATIO = 1.3235294118
export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: Device.isWeb ? 10 : 0,
    paddingBottom: 24
  },

  ModalContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
    justifyContent: 'flex-end'
  },

  background: {
    width: '100%',
    minHeight: CONTAINER_HEIGHT,
    backgroundColor: colors.palette.white,
    height: getIsWeb() ? 305 / SENSEI_BANNER_ASPECT_RATIO : Device.screenWidth / SENSEI_BANNER_ASPECT_RATIO,
    overflow: 'hidden'
  },

  card: {
    backgroundColor: colors.palette.white,
    borderRadius: 10,
    padding: 16,
    marginVertical: 10,
    elevation: 2
  },

  actionButton: {
    backgroundColor: colors.palette.blue6D,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignSelf: 'center',
    borderRadius: 20,
    marginVertical: 10
  },

  actionButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontWeight: 'bold'
  },

  InputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 16 + Device.insetBottom / 2,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    backgroundColor: colors.palette.white,
    borderTopWidth: 0.5,
    borderColor: colors.palette.greyF2
  },

  BackButtonContainer: {
    display: 'flex',
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
    flexShrink: 0,
    borderWidth: 1,
    borderColor: colors.palette.greyF2,
    borderRadius: 10
  },

  BackButtonText: {
    color: colors.palette.blue04,
    marginLeft: 8,
    fontSize: 12
  },

  textInput: {
    flex: 1,
    height: 40,
    backgroundColor: colors.palette.white,
    borderRadius: 20,
    paddingHorizontal: 15,
    elevation: 2
  },

  sendButton: {
    backgroundColor: colors.palette.blue6D,
    marginLeft: 10,
    borderRadius: 20,
    padding: 10
  },

  InfoText: {
    color: colors.palette.greyBDB,
    marginLeft: 20,
    fontSize: 10,
    flexShrink: 1
  },

  MessageList: {
    paddingBottom: 20
  },
  MessageListContainer: {
    paddingHorizontal: 16
  },

  FaqBackground: {
    backgroundColor: colors.palette.grey08,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4
  },
  FaqIcon: {
    color: colors.palette.white
  },
  FaqText: {
    color: colors.palette.white,
    fontSize: 12
  },
  IconBack: {
    height: 32,
    width: 32,
    zIndex: 9899999999999
  },

  IconBackHitSlop: {
    top: 44,
    bottom: 44,
    left: 44,
    right: 44
  },
  circles: {
    width: 150,
    height: 150,
    position: 'absolute',
    top: getIsWeb() ? 150 : 165,
    right: getIsWeb() ? 0 : 16, // Position from right instead of left for better responsiveness
    zIndex: 1 // Ensure it renders above the background
  },
  SenseiHistoryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16
  },
  SenseiHistoryButtonText: {
    color: colors.palette.white
  },
  lottieIcon: {
    width: 100,
    height: 100,
    zIndex: 99999
  },
  lottieContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '39%',
    height: '150%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  ScrollToTopContainer: {
    position: 'absolute',
    bottom: Device.isWeb ? 85 : 120,
    left: 0,
    right: 0,
    borderRadius: 24,
    zIndex: 100,
    alignItems: 'center'
  },
  ScrollToTop: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
    height: 35,
    width: 35,
    borderRadius: 50
  }
})
