import { CustomShadowedView } from '@poker-shots/components'
import { StatKeysType, InitialStatsData, ShotsGameStatsInterface, STATS_CONFIG } from '@poker-shots/utils'
import React, { JSX } from 'react'
import { View } from 'react-native'
import { CareerCircularProgress } from '../../career-circular-progress'
import { styles } from './aof-poker-stats.styles'

interface AofStatsProps {
  data: ShotsGameStatsInterface
}

export const AofStats = (props: AofStatsProps): JSX.Element => {
  const { data } = props
  return (
    <CustomShadowedView style={styles.StatsRowCardContainer}>
      <View style={styles.StatsRow}>
        <CareerCircularProgress
          value={data?.allin}
          label={STATS_CONFIG.allin.label}
          progressColor={STATS_CONFIG.allin.color}
          itemKey={StatKeysType.ALLIN}
        />
        <CareerCircularProgress
          value={data?.fold}
          label={STATS_CONFIG.fold.label}
          progressColor={STATS_CONFIG.fold.color}
          itemKey={StatKeysType.FOLD}
        />
        <CareerCircularProgress
          value={data?.fta}
          label={STATS_CONFIG.fta.label}
          progressColor={STATS_CONFIG.fta.color}
          itemKey={StatKeysType.FTA}
        />
        <CareerCircularProgress
          value={data?.ats}
          label={STATS_CONFIG.ats.label}
          progressColor={STATS_CONFIG.ats.color}
          itemKey={StatKeysType.ATS}
        />
      </View>
    </CustomShadowedView>
  )
}
