import { StyleSheet } from 'react-native'
import { colors, fonts } from '@poker-shots/theme'
import { getShadowStyle } from '../../custom-shadowed-view/custom-shadowed-view.styles'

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
  HeadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    paddingTop: 6,
    marginBottom: 8
  },
  ReorderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.palette.blueC67,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    backgroundColor: colors.palette.blueF4
  },
  ReorderText: {
    fontSize: 10,
    fontWeight: '500',
    lineHeight: 16,
    color: colors.palette.blue04
  },
  Row: {
    flexDirection: 'row',
    alignItems: 'center'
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
    marginVertical: 8
  },
  Title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    marginRight: 4,
    color: colors.palette.black391
  },
  InfoView: {
    padding: 10,
    width: 225,
    height: 'auto',
    elevation: 3,
    ...getShadowStyle(4)
  },
  InfoText: {
    fontSize: 10
  },
  ChartContainer: {
    backgroundColor: colors.palette.black249,
    marginVertical: 10,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8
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
    marginBottom: 0
  },
  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    backgroundColor: colors.palette.white,
    elevation: 4.5,
    ...getShadowStyle(4),
    borderRadius: 8,
    width: 160,
    height: 'auto'
  },
  ToolTipContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  },
  ToolTipContent: {
    fontFamily: fonts.medium,
    fontWeight: '500',
    fontSize: 12,
    color: colors.palette.black212,
    padding: 0,
    lineHeight: 18
  },
  DropDownButtonContainer: { flexDirection: 'row', alignItems: 'center', marginLeft: 16 },
  CustomMarginRight: {
    marginRight: 8
  }
})
