import { StyleSheet } from 'react-native'
import { colors } from '../../../theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  },
  FilterContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingLeft: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  Row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 6
  },
  ChartTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: colors.palette.grey021,
    marginBottom: 40
  },
  InfoIcon: {
    marginBottom: 2
  },
  Section: {
    marginVertical: 10
  },
  Title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    marginRight: 4,
    color: colors.palette.black391
  },
  InfoView: {
    backgroundColor: colors.palette.blue04,
    padding: 10,
    width: 225,
    height: 'auto'
  },
  InfoText: {
    color: colors.inverseWhiteBlackColor,
    fontSize: 10
  },
  SubText: {
    fontSize: 12,
    color: colors.palette.grey169,
    marginBottom: 10,
    paddingHorizontal: 20
  },
  ChartContainer: {
    backgroundColor: colors.palette.black249,
    marginVertical: 10,
    paddingVertical: 30,
    paddingHorizontal: 20
  },
  FooterContainer: {
    borderRadius: 24,
    marginVertical: 3,
    paddingVertical: 8,
    marginTop: 12,
    paddingHorizontal: 40
  },
  FooterText: {
    fontSize: 12,
    textAlign: 'center',
    color: colors.palette.grey104
  },
  ContentContainer: {
    marginBottom: 5
  }
})
