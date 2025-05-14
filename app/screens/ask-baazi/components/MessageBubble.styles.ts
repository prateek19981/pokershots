import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  bubbleContainer: {
    margin: 8,
    flexDirection: 'row',
    justifyContent: 'flex-start'
  },
  userContainer: {
    justifyContent: 'flex-end'
  },
  botContainer: {
    justifyContent: 'flex-start'
  },
  bubble: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    maxWidth: '80%',
    width: 'auto'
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
