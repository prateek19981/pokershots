import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  bubbleContainer: {
    marginVertical: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 1,
    width: '100%'
  },
  userContainer: {
    justifyContent: 'flex-end'
  },
  botContainer: {
    justifyContent: 'center',
    width: '100%'
  },
  bubble: {
    paddingHorizontal: 8,
    paddingVertical: 16,
    borderRadius: 20,
    width: '100%'
  },
  userBubble: {
    backgroundColor: colors.palette.blue04,
    color: colors.palette.white,
    borderBottomRightRadius: 0
  },
  botBubble: {
    backgroundColor: colors.palette.blueF4,
    borderBottomLeftRadius: 0
  },
  messageText: {
    fontSize: 12,
    fontWeight: '500'
  },
  userText: {
    color: colors.palette.white
  },
  botText: {
    color: colors.palette.black
  }
})