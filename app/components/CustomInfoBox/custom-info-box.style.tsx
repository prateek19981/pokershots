import { colors } from '@poker-shots/theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = ((props) => (
  StyleSheet.create({
    Title: {
      fontSize: 12,
      fontWeight: '400'
    },
    InfoBox: {
      height: props.height,
      width: props.width,
      flexDirection: 'column',
      justifyContent: 'space-between',
      backgroundColor: props.backgroundColor,
      borderRadius: 16,
      padding: 16
    },
    Value: {
      fontSize: 24,
      fontWeight: '800'
    },
    Content: {
      fontSize: 14,
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    InfoBoxDecorator: {
      height: 20,
      width: 32
    },
    CardIcon: {
      width: props.CARD_WIDTH,
      height: props.CARD_HEIGHT,
      borderRadius: 2
    } as ViewStyle,
    Cards: {
      flexDirection: 'row',
      justifyContent: 'flex-start'
    } as ViewStyle,
    Chip: {
      height: 16,
      justifyContent: 'center',
      alignItems: 'center',
      width: 30,
      borderRadius: 25,
      backgroundColor: colors.palette.white,
      color: colors.palette.black
    },
    ChipText: {
      fontSize: 9
    }
  })
))