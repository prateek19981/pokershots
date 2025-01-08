import { colors } from '@poker-shots/theme'
import { StyleSheet } from 'react-native'

// Stylesheet
export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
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
    paddingVertical: 16,
    width: '100%',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    borderTopColor: colors.palette.greyB38,
    backgroundColor: colors.palette.white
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
    marginLeft: 8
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
    width: 240,
    marginLeft: 20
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
  }
})