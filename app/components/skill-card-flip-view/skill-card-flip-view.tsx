import { addCommasToNumber, convertNumberToCommasKLC, DATE_FORMAT, formatDate } from '@baazi-games/js-common-utils'
import { getPercentage } from '@poker-shots/utils'
import React, { FC, forwardRef, Fragment, Ref, RefObject, useCallback, useImperativeHandle, useMemo, useRef } from 'react'
import { Pressable, View } from 'react-native'
import Reanimated, {
  AnimatedStyle,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming
} from 'react-native-reanimated'
import { CustomFastText } from '../custom-fast-text'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { CustomReanimatedShadowedView } from '../custom-shadowed-view'
import { Icon } from '../icon'
import { CareerDataProps, StatKeysType } from '@poker-shots/utils'
import { styles } from './skill-card-flip-view.styles'
import { colors } from '@poker-shots/theme'

const statsDataTemplate = [
  { key: 'total_winnings', title: 'Winnings', isKLC: true, isCurrency: true },
  { key: 'skill_score.last_hundred_biggest_score', title: 'Biggest Score', isKLC: true, isCurrency: true },
  { key: 'tournament_played', title: 'Played', isComma: true },
  { key: 'tournament_cashed', title: 'Cashed', isComma: true, isPercent: true, percentBaseKey: 'tournamentsPlayed' },
  { key: 'ft_tournament', title: 'Final Tables', isComma: true },
  { key: 'tournamet_won', title: 'Won', isComma: true },
  { key: 'reg_date', title: 'Playing Since', dateFormat: DATE_FORMAT.MMM_YY }
]

const reverseStatsDataTemplate = [
  { key: 'last_hundered_itm_count_percentile', title: 'ITM', statKey: StatKeysType.SKILL_SCORE_ITM },
  { key: 'last_hundred_roi_percentile', title: 'ROI', statKey: StatKeysType.SKILL_SCORE_ROI },
  { key: 'last_hundred_cashes', title: 'Winnings', statKey: StatKeysType.SKILL_SCORE_WINNINGS },
  { key: 'last_hundred_ft_count_percentile', title: 'Final Tables', statKey: StatKeysType.SKILL_SCORE_FT },
  { key: 'last_hundred_Rank_1_percentile', title: '1st Rank', statKey: StatKeysType.SKILL_SCORE_FIRST_RANK },
  { key: 'last_hundred_biggest_score', title: 'Biggest Score', statKey: StatKeysType.SKILL_SCORE_BIGGEST_SCORE }
]

interface IStatsItemsProps {
  careerData: CareerDataProps
  selfCareerData: CareerDataProps
  isSelf: boolean
  animatedStyle: AnimatedStyle
  flipRef?: RefObject<number>
  flipContainer?: () => void
}

const StatsItems: FC<IStatsItemsProps> = (props) => {
  const { isSelf, careerData, selfCareerData, animatedStyle } = props
  const statsData = useMemo(() => statsDataTemplate.map((data) => {
    let valueFormatted = careerData[data.key]
    let selfValueFormatted = selfCareerData[data.key]

    if (data.isComma || data.isKLC) {
      if (data.isKLC) {
        valueFormatted = convertNumberToCommasKLC(valueFormatted)
        selfValueFormatted = convertNumberToCommasKLC(selfValueFormatted)
      } else {
        valueFormatted = addCommasToNumber(valueFormatted)
        selfValueFormatted = addCommasToNumber(selfValueFormatted)
      }
    }

    if (data.isKLC) {
      valueFormatted = convertNumberToCommasKLC(valueFormatted)
      selfValueFormatted = convertNumberToCommasKLC(selfValueFormatted)
    }

    if (data.isCurrency) {
      valueFormatted = `₹ ${valueFormatted}`
      selfValueFormatted = `₹ ${selfValueFormatted}`
    }

    if (data.dateFormat) {
      valueFormatted = formatDate(valueFormatted, data.dateFormat).replace(' ', '\'')
      selfValueFormatted = formatDate(selfValueFormatted, data.dateFormat).replace(' ', '\'')
    }

    return {
      ...data,
      percentValue: data.isPercent ? getPercentage(careerData[data.key], careerData[data.percentBaseKey]) + '%' : '',
      selfPercentValue: data.isPercent ? getPercentage(selfCareerData[data.key], selfCareerData[data.percentBaseKey]) + '%' : '',
      value: careerData[data.key],
      selfValue: selfCareerData[data.key],
      valueFormatted: careerData[data.key] ? valueFormatted : '0',
      selfValueFormatted: selfCareerData[data.key] ? selfValueFormatted : '0'
    }
  }), [careerData, selfCareerData])

  return (
    <CustomReanimatedShadowedView style={[styles.VersusStatItemsParentContainer, animatedStyle]}>
      {statsData.map((statsItem, index) => (
        <Fragment key={`item-${statsItem.key}`}>
          <View key={`item-${statsItem.key}`} style={styles.VersusStatItemContainer}>
            {isSelf
              ? null
              : (
                <View style={styles.VersusValueContainer}>
                  <CustomFastText style={styles.VersusData} numberOfLines={1}>
                    {statsItem.valueFormatted}
                  </CustomFastText>
                  {statsItem.isPercent && statsItem.value
                    ? (
                      <CustomFastText style={styles.VersusDataPercent}>{` (${statsItem.percentValue})`}</CustomFastText>
                    )
                    : null}
                </View>
              )}
            <View style={styles.VersusStatsLabelBackground}>
              <CustomFastText style={styles.VersusStatsLabel}>{statsItem.title}</CustomFastText>
            </View>

            <View style={styles.VersusValueSelfContainer}>
              <CustomFastText style={styles.VersusData} numberOfLines={1}>
                {statsItem.selfValueFormatted}
              </CustomFastText>
              {statsItem.isPercent && statsItem.selfValue
                ? (
                  <CustomFastText style={styles.VersusDataPercent}>{` (${statsItem.selfPercentValue})`}</CustomFastText>
                )
                : null}
            </View>
          </View>
          {index !== statsData.length - 1
            ? (
              <View key={`divider-${statsItem.key}`} style={styles.DividerContainer}>
                {isSelf
                  ? null
                  : (
                    <>
                      <View style={styles.DividerOpponent} />
                      <View style={styles.DividerGap} />
                    </>
                  )}
                <View style={styles.DividerSelf} />
              </View>
            )
            : null}
        </Fragment>
      ))}
    </CustomReanimatedShadowedView>
  )
}

const StatsReverseItems: FC<IStatsItemsProps> = (props) => {
  const { isSelf, careerData, selfCareerData, animatedStyle, flipRef, flipContainer } = props

  const statsData = useMemo(() => reverseStatsDataTemplate.map((data) => ({
    ...data,
    value: careerData?.skill_score[data.key] ?? 0,
    selfValue: selfCareerData?.skill_score[data.key] ?? 0
  })), [careerData, selfCareerData])

  const onPressLabel = useCallback((): void => {
    if (flipRef?.current === 1) {
      console.log('In progress')
    } else {
      flipContainer?.()
    }
  }, [])

  return (
    <CustomReanimatedShadowedView
      style={[
        styles.VersusStatItemsParentContainer,
        styles.VersusStatReverseItemsParentContainer,
        animatedStyle
      ]}
    >
      {statsData.map((statsItem) => (
        <View key={`item-${statsItem.key}`} style={styles.VersusStatItemContainerReverse}>
          <View style={styles.VersusStatItemContainerReverseInner}>
            {isSelf
              ? null
              : (
                <View style={styles.VersusValueContainer}>
                  <CustomFastText style={styles.VersusData} numberOfLines={1}>
                    {statsItem.value}
                  </CustomFastText>
                </View>
              )}
            <CustomTouchableOpacity
              style={styles.VersusStatsLabelBackground}
              onPress={() => {
                onPressLabel(statsItem.statKey)
              }}
            >
              <CustomFastText style={styles.VersusStatsLabel}>{statsItem.title}</CustomFastText>
              <Icon
                name={'info-icon-cashier'}
                color={colors.palette.black80}
                size={11}
                style={styles.InfoIconReverseLabel}
              />
            </CustomTouchableOpacity>

            <View style={styles.VersusValueSelfContainer}>
              <CustomFastText style={styles.VersusData} numberOfLines={1}>
                {statsItem.selfValue}
              </CustomFastText>
            </View>
          </View>
          <View style={styles.ProgressContainer}>
            {isSelf
              ? null
              : (
                <>
                  <View style={styles.ContainerProgressOpponent}>
                    <View style={[styles.ProgressOpponent, { width: `${(Number(statsItem.value || 1) / 1000) * 100}%` }]} />
                  </View>
                  <View style={styles.DividerGap} />
                </>
              )}
            <View style={[styles.ContainerProgressSelf, isSelf ? styles.ContainerProgressOnlySelf : {}]}>
              <View style={[styles.ProgressSelf, { width: `${(Number(statsItem.selfValue || 1) / 1000) * 100}%` }]} />
            </View>
          </View>
        </View>
      ))}
      <View style={styles.LastContainer}>
        <CustomFastText style={styles.LastContainerText}>{'Scores are relative to other users, shown on a scale of 1000, based on the last 100 tournaments'}</CustomFastText>
      </View>
    </CustomReanimatedShadowedView>
  )
}

const FlipView = Reanimated.createAnimatedComponent(Pressable)
const FLIP_DURATION = 900

export interface ISkillCardFlipViewRef {
  flipContainer: ((animate?: boolean) => Promise<void>) | undefined
  getCurrentFlipValue: () => number
}

interface ISkillCardFlipViewProps {
  ref?: Ref<ISkillCardFlipViewRef>
  isSelf: boolean
  careerData: CareerDataProps
  selfCareerData: CareerDataProps
  isForceDark?: boolean
  supportsFlip?: boolean
  isTutorialShown?: boolean
}

export const SkillCardFlipView = forwardRef((props: ISkillCardFlipViewProps, ref: Ref<ISkillCardFlipViewRef>) => {
  const { isSelf, careerData, selfCareerData, supportsFlip = true} = props

  const flip = useSharedValue(0, true)
  const flipRef = useRef<number>(0)

  const flipStyle = useAnimatedStyle(() => {
    const rotate = interpolate(flip.value, [0, 0.5, 0.5, 1], [0, 90, -90, 0])
    const skew = interpolate(flip.value, [0, 0.5, 0.5, 1], [0, -15, 15, 0])
    return {
      transform: [{ rotateY: `${rotate}deg` }, { skewY: `${skew}deg` }]
    }
  })

  const itemsStyle = useAnimatedStyle(() => {
    const opacity = interpolate(flip.value, [0, 0.5, 0.5, 1], [1, 1, 0, 0])
    return {
      opacity
    }
  })

  const reverseItemsStyle = useAnimatedStyle(() => {
    const opacity = interpolate(flip.value, [0, 0.5, 0.5, 1], [0, 0, 1, 1])
    return {
      opacity
    }
  })

  const toggleStat = useRef((toValue: number): void => {
    flipRef.current = toValue
  }).current

  const flipContainer = useCallback((animate = true, delay: number = 0): Promise<void> => new Promise<void>((resolve) => {
    if (supportsFlip) {
      const toValue = flipRef.current === 0 ? 1 : 0
      flip.value = withDelay(delay, withTiming(toValue, { duration: animate ? FLIP_DURATION / 2 : 10 }, () => {
        runOnJS(toggleStat)(toValue)
        runOnJS(resolve)()
      }))
    }
  }), [supportsFlip])

  const getCurrentFlipValue = useRef((): number => flipRef.current).current

  useImperativeHandle(ref, () => ({ flipContainer, getCurrentFlipValue }))

  return (
    <FlipView style={[styles.FlipStatsContainer, flipStyle]} onPress={() => flipContainer()}>
      <StatsItems
        careerData={careerData}
        selfCareerData={selfCareerData}
        isSelf={isSelf}
        animatedStyle={itemsStyle}
      />
      <StatsReverseItems
        careerData={careerData}
        selfCareerData={selfCareerData}
        isSelf={isSelf}
        animatedStyle={reverseItemsStyle}
        flipRef={flipRef}
        flipContainer={flipContainer}
      />
    </FlipView>
  )
})
