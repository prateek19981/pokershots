import { CustomShadowedView, CareerCircularProgress, CareerShowdownProgress } from '@poker-shots/components'
import React, { forwardRef, memo } from 'react'
import { View } from 'react-native'
import { STATS_CONFIG, ShotsGameStatsInterface, StatKeysType } from '@poker-shots/utils'
import { styles } from './game-poker-stats.styles'

interface RingStatsProp {
  data: ShotsGameStatsInterface
}

export const RingStats = memo(
  forwardRef((props: RingStatsProp) => {
    const { data } = props

    return (
      <>
        <CustomShadowedView style={styles.StatsRowCardContainer}>
          <View style={styles.StatsRow}>
            <CareerCircularProgress
              value={data?.vpip}
              label={STATS_CONFIG.vpip.label}
              progressColor={STATS_CONFIG.vpip.color}
              itemKey={StatKeysType.VPIP}
            />
            <CareerCircularProgress
              value={data?.pfr}
              label={STATS_CONFIG.pfr.label}
              progressColor={STATS_CONFIG.pfr.color}
              itemKey={StatKeysType.PFR}
            />
            <CareerCircularProgress
              value={data?.threeBet}
              label={STATS_CONFIG.threeBet.label}
              progressColor={STATS_CONFIG.threeBet.color}
              itemKey={StatKeysType.TBET}
            />
            <CareerCircularProgress
              value={data?.foldToThreeBet}
              label={STATS_CONFIG.foldToThreeBet.label}
              progressColor={STATS_CONFIG.foldToThreeBet.color}
              itemKey={StatKeysType.FTTBET}
            />
          </View>
          <View style={styles.StatsRow}>
            <CareerCircularProgress
              value={data?.cbet}
              label={STATS_CONFIG.cbet.label}
              progressColor={STATS_CONFIG.cbet.color}
              itemKey={StatKeysType.CBET}
            />
            <CareerCircularProgress
              value={data?.foldToCbet}
              label={STATS_CONFIG.foldToCbet.label}
              progressColor={STATS_CONFIG.foldToCbet.color}
              itemKey={StatKeysType.FTCBET}
            />
            <CareerCircularProgress
              value={data?.steal}
              label={STATS_CONFIG.steal.label}
              progressColor={STATS_CONFIG.steal.color}
              itemKey={StatKeysType.STEAL}
            />
            <CareerCircularProgress
              value={data?.checkRaise}
              label={STATS_CONFIG.checkRaise.label}
              progressColor={STATS_CONFIG.checkRaise.color}
              itemKey={StatKeysType.CR}
            />
          </View>
        </CustomShadowedView>
        <CustomShadowedView style={styles.StatsRowWinCardContainer}>
          <CareerShowdownProgress
            wtsd={data?.wtsd}
            wsd={data?.wsd}
            wtsdLabel={STATS_CONFIG.wtsd.label}
            wsdLabel={STATS_CONFIG.wsd.label}
            progressColorWsd={STATS_CONFIG.wsd.color}
            progressColorWtsd={STATS_CONFIG.wtsd.color}
          />
        </CustomShadowedView>
      </>
    )
  })
)
