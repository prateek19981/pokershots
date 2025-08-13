import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@poker-shots/theme'
import { getIsWeb } from '@poker-shots/utils'

const isWeb = getIsWeb()

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.blueF4,
    marginTop: 4,
    marginHorizontal: isWeb ? 32 : 16,
    borderRadius: 16
  }  as ViewStyle,
  ComparisonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8
  },
  VersusImage: {
    height: 26,
    width: 26,
    marginTop: 2
  } as ImageStyle,
  ComparisonHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  } as ViewStyle,
  youTag: {
    backgroundColor: colors.palette.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    fontWeight: '500'
  } as TextStyle,
  headerText: {
    fontSize: 14,
    fontWeight: '600'
  } as TextStyle,
  ComparisonData: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    borderBottomWidth: 0
  } as ViewStyle,
  ComparisonDataItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,
  ComparisonDataItemText: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    paddingVertical: 8
  } as TextStyle,
  ComparisonDataItemTitle: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    textAlign: 'center'
  } as TextStyle,
  ComparisonDataItemTextRight: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
    paddingVertical: 8
  } as TextStyle,
  ComparisonDataItemSeparator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8
  } as ViewStyle,
  ComparisonDataItemSeparatorLineRed: {
    flex: 1,
    height: 2,
    backgroundColor: colors.palette.redD5,
    marginRight: 16,
    opacity: 0.16
  } as ViewStyle,
  ComparisonDataItemSeparatorLineBlue: {
    flex: 1,
    height: 2,
    backgroundColor: colors.palette.blue4A,
    opacity: 0.16,
    marginLeft: 16
  } as ViewStyle,
  ComparisonFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.palette.grayF6,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: colors.palette.greyE9E
  } as ViewStyle,
  ComparisonFooterText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.palette.black00
  } as TextStyle,
  ComparisonFooterIcon: {
    transform: [{ rotate: '-90deg' }],
    fontWeight: '400'
  } as TextStyle
})