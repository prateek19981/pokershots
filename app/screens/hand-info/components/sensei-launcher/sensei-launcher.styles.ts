import { StyleSheet } from 'react-native'
import { palette } from '@poker-shots/theme'
import { Device, getIsWeb } from '@poker-shots/utils'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const styles = StyleSheet.create({
  Chatbot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 300,
    height: 550,
    backgroundColor: palette.white,
    borderRadius: 10,
    shadowColor: palette.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 999
  },
  ChatbotHandInfo: {
    position: 'absolute',
    bottom: getIsWeb() ? 230 : -45,
    height: getIsWeb() ? 455 : 537
  }
})
