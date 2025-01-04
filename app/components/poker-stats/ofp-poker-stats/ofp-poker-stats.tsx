import { CustomFastText, CustomShadowedView, CustomTouchableOpacity } from '@poker-shots/components'
import React, { FC, forwardRef, memo, useMemo, JSX, useCallback } from 'react'
import { Text, View } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { CareerCircularProgress } from '../../career-circular-progress'
import { InitialOFPStatsData, Logger, STATS_CONFIG, ShotsOFPGameStatsInterface, StatKeysType } from '@poker-shots/utils'
import { styles } from './ofp-poker-stats.styles'
import { PIE_SIZE } from '../../game-stats/game-stats.styles'
import { colors } from '@poker-shots/theme'
import Icon from '@expo/vector-icons/Feather'

export interface IOFPFantasyStatText {
  title: string
  dataValue: number
  statKey: StatKeysType
  backgroundColor: string
}

interface IOFPStatsProps {
  data: ShotsOFPGameStatsInterface | typeof InitialOFPStatsData
}

export const OFPStats = memo((props: IOFPStatsProps) => {
  const { data } = props

  const fantasyStats: IOFPFantasyStatText[] = useMemo(
    () => [
      {
        title: 'QQ',
        statKey: StatKeysType.ENTERING_FANTASY,
        dataValue: data?.fantasyQQPercent,
        backgroundColor: colors.palette.blue007
      },
      {
        title: 'KK',
        statKey: StatKeysType.ENTERING_FANTASY,
        dataValue: data?.fantasyKKPercent,
        backgroundColor: colors.palette.orange15
      },
      {
        title: 'AA',
        statKey: StatKeysType.ENTERING_FANTASY,
        dataValue: data?.fantasyAAPercent,
        backgroundColor: colors.palette.yellowF7
      },
      {
        title: 'Three of a kind',
        statKey: StatKeysType.ENTERING_FANTASY,
        dataValue: data?.fantasyTOKPercent,
        backgroundColor: colors.palette.green78
      }
    ],
    [data]
  )

  const OFPFantasyStatText: FC<IOFPFantasyStatText> = ({ title, dataValue, backgroundColor }) => (
    <View style={styles.LabelTextContainer}>
      <View style={[styles.LabelColor, { backgroundColor }]} />
      <CustomFastText style={styles.LabelText}>{`${title}`}</CustomFastText>
      <CustomFastText style={styles.LabelTextValue}>{`${dataValue}%`}</CustomFastText>
    </View>
  )

  const calculateArcPath = useCallback((cx, cy, radius, startAngle, endAngle) => {
    const start = {
      x: cx + radius * Math.cos((Math.PI / 180) * startAngle),
      y: cy + radius * Math.sin((Math.PI / 180) * startAngle)
    }
    const end = {
      x: cx + radius * Math.cos((Math.PI / 180) * endAngle),
      y: cy + radius * Math.sin((Math.PI / 180) * endAngle)
    }

    const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0

    return `M ${cx},${cy} L ${start.x},${start.y} A ${radius},${radius} 0 ${largeArcFlag} 1 ${end.x},${end.y} Z`
  }, [])

  const renderSemicirclePieChart = (): JSX.Element | null => {
    const cx = PIE_SIZE / 2
    const cy = PIE_SIZE / 2
    const radius = PIE_SIZE / 2
    const innerRadius = PIE_SIZE / 2.8

    const totalValue = fantasyStats.reduce((sum, stat) => sum + stat.dataValue, 0)

    if (totalValue === 0) {
      Logger.log('Total value is 0, skipping rendering pie chart')
      return null
    }

    let startAngle = -180

    return (
      <Svg height={PIE_SIZE / 2} width={PIE_SIZE}>
        {fantasyStats.map((stat, index) => {
          const percentage = stat.dataValue / totalValue
          const sweepAngle = Math.max(percentage * 180, 0.5)
          const endAngle = startAngle + sweepAngle

          if (sweepAngle < 0.5) {
            console.warn(`Skipping slice with tiny value: ${stat.dataValue}`)
            return null
          }
          const outerPath = calculateArcPath(cx, cy, radius, startAngle, endAngle)

          startAngle = endAngle

          return <Path key={index} d={outerPath} fill={stat.backgroundColor} />
        })}

        {innerRadius > 0 && (
          <Path
            d={`M ${cx},${cy} m -${innerRadius},0 a ${innerRadius},${innerRadius} 0 1,1 ${
              innerRadius * 2
            },0 a ${innerRadius},${innerRadius} 0 1,1 -${innerRadius * 2},0`}
            fill="white"
          />
        )}
      </Svg>
    )
  }

  return (
    <>
      <CustomShadowedView style={styles.StatsRowCardContainer}>
        <Text style={styles.HandsPlayedText}>
          {'Hands Played: '}
          <Text style={styles.HandsPlayedTextValue}>{data?.totalHandsPlayed}</Text>
        </Text>
        <View style={styles.StatsRow}>
          <CareerCircularProgress
            value={data?.fantasyPercent}
            label={STATS_CONFIG.fantasy.label}
            progressColor={STATS_CONFIG.fantasy.color}
            itemKey={StatKeysType.FANTASY}
          />
          <CareerCircularProgress
            value={data?.refantasyPercent}
            label={STATS_CONFIG.reFantasy.label}
            progressColor={STATS_CONFIG.reFantasy.color}
            itemKey={StatKeysType.REFANTASY}
          />
          <CareerCircularProgress
            value={data?.foulPercent}
            label={STATS_CONFIG.foul.label}
            progressColor={STATS_CONFIG.foul.color}
            itemKey={StatKeysType.FOUL}
          />
          <CareerCircularProgress
            value={data?.rph}
            label={STATS_CONFIG.rph.label}
            progressColor={STATS_CONFIG.rph.color}
            itemKey={StatKeysType.RPH}
            suffix={''}
            progressValueDenominator={20}
          />
        </View>
      </CustomShadowedView>
      <CustomShadowedView style={styles.StatsFantasyProgressBarContainer}>
        <CustomTouchableOpacity style={styles.PieContainer}>
          <View style={styles.EnteringFantasyContainer}>
            <CustomFastText style={styles.EnteringFantasyText}>Entering Fantasy</CustomFastText>
            <Icon name={'info'} color={colors.palette.grey4F} size={12} />
          </View>
          <View style={styles.SVGContainer}>{renderSemicirclePieChart()}</View>
        </CustomTouchableOpacity>
        <View style={styles.FantasyLabelContainer}>
          {fantasyStats.map((stat, index) => (
            <OFPFantasyStatText key={index} {...stat} />
          ))}
        </View>
      </CustomShadowedView>
    </>
  )
})
