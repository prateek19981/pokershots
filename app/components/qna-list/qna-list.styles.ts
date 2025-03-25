import { colors } from '@poker-shots/theme'
import { Dimensions, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const screenWidth = Dimensions.get('window').width

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  },
  FAQContainer: {
    borderColor: colors.palette.blueD0,
    backgroundColor: colors.palette.white,
    marginHorizontal: 14,
    marginTop: 16
  } as ViewStyle,

  EntendedFAQContainer: {
    marginHorizontal: 32
  },

  SectionContainerStyle: {
    justifyContent: 'center'
  } as ViewStyle,

  ContentContainer: {
    marginTop: 2,
    borderBottomWidth: 1,
    paddingBottom: 5,
    borderColor: colors.palette.greyE2
  },

  QuestionContainer: {
    borderBottomWidth: 1,
    borderColor: colors.palette.greyE2,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  QuestionText: {
    marginLeft: 1,
    color: colors.palette.black1,
    fontSize: 14,
    fontWeight: '600',
    // Total screen width misus the margin (62) from Icon used and horizontal padding (32)
    width: screenWidth - 32 - 62
  } as TextStyle,

  ExpandIcon: {},

  AnswerContainer: {
    paddingBottom: 15,
    borderBottomWidth: 0,
    borderColor: colors.palette.greyE2
  } as ViewStyle,

  AnswerText: {
    marginLeft: 1,
    color: colors.palette.grey021,
    fontSize: 14,
    fontWeight: '400'
  } as TextStyle,

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
