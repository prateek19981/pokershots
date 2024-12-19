import { CustomFastText, CustomTouchableOpacity } from '@poker-shots/components'
import { StatKeysType } from '@poker-shots/utils'
import React, { memo, useRef, JSX, useMemo } from 'react'
import { StyleProp, TextStyle, View } from 'react-native'
import { colors } from '@poker-shots/theme'
import Icon from '@expo/vector-icons/Feather'
import { styles } from './career-showdown-progress.styles'

interface ICareerShowdownProgressProps {
  wtsd: number
  wsd: number
  wtsdLabel: string
  wsdLabel: string
  progressColorWtsd?: string
  progressColorWsd?: string
  onPressStatsInfo: (itemKey: StatKeysType) => void
}

const CareerShowdownProgressComponent = (props: ICareerShowdownProgressProps): JSX.Element => {
  const {
    wtsd,
    wsd,
    wtsdLabel,
    wsdLabel,
    progressColorWtsd = colors.palette.yellow42,
    progressColorWsd = colors.palette.blueE3,
    onPressStatsInfo
  } = props

  const onPress = useRef((itemKey: StatKeysType) => {
    onPressStatsInfo(itemKey)
  }).current

  const wsdWidth = wsd ? (wtsd ? (wsd * wtsd) / 100 : 0) : 0

  const labelTextStyleWtsd = useMemo<StyleProp<TextStyle>>(() => ({ color: progressColorWtsd }), [progressColorWtsd])

  return (
    <View style={styles.ProgressBarContainer}>
      <View style={styles.ShowDownProgressContainer}>
        <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => onPress(StatKeysType.WTSD)}>
          <CustomFastText style={[styles.LabelText, labelTextStyleWtsd]}>{wtsdLabel}</CustomFastText>
          <CustomFastText style={[styles.ValueText, labelTextStyleWtsd]}>{`${wtsd}%`}</CustomFastText>
          <Icon name={'info'} color={progressColorWtsd} size={14} />
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.RowAlignedText} onPress={() => onPress(StatKeysType.WSD)}>
          <Icon name={'info'} color={progressColorWsd} size={14} />
          <CustomFastText style={[styles.ValueText, labelTextStyleWtsd]}>{`${wsd}%`}</CustomFastText>
          <CustomFastText style={[styles.LabelText, labelTextStyleWtsd]}>{wsdLabel}</CustomFastText>
        </CustomTouchableOpacity>
      </View>
      <View>
        <View style={styles.ShowDownProgressBackground} />
        <View style={[styles.OverlappedShowdownProgress, { width: `${wtsd}%`, backgroundColor: progressColorWtsd }]} />
        <View style={[styles.OverlappedShowdownProgress, { width: `${wsdWidth}%`, backgroundColor: progressColorWsd }]} />
      </View>
    </View>
  )
}

export const CareerShowdownProgress = memo(CareerShowdownProgressComponent)
