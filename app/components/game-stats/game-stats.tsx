import React, { memo, useCallback, useEffect, useMemo } from 'react'
import { View } from 'react-native'
import { InitialOFPStatsData, InitialStatsData, SHOTS_GAME_STATS_GAME_TYPE } from '@poker-shots/utils'
import { AofStats } from '../poker-stats/aof-poker-stats'
import { RingStats } from '../poker-stats/game-poker-stats'
import { StatsFilters } from '../stats-filters/stats-filters'
import { styles } from './game-stats.styles'
import { useGameStatsFiltersStore } from '../../store/game-stats-filter-store'
import { OFPStats } from '../poker-stats/ofp-poker-stats'
import { useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import useMapGameStats from './use-game-map-stats'
import { APIResult } from '@poker-shots/types'
import { StatsData } from '../../services/api-invokes/get-stats'

interface IGameStatsProps {
  userId: number
  shotsGameType: SHOTS_GAME_STATS_GAME_TYPE
}

const GameStatsComponent: React.FunctionComponent<IGameStatsProps> = ({ userId, shotsGameType }) => {
  const {
    gameStatsFilters,
    miniGameTypeFilters,
    fantasyGroupIdFilters,
    selectedStatsFilter,
    selectedMiniGameTypeFilter,
    selectedFantasyGroupIdFilter,
    setSelectedStatsFilter,
    setSelectedMiniGameTypeFilter,
    setSelectedFantasyGroupIdFilter
  } = useGameStatsFiltersStore()

  const fetchUserStatsData = async () => {
    const payload = {
      gameType: shotsGameType,
      mini_game_type: selectedMiniGameTypeFilter?.value,
      period: selectedStatsFilter?.value,
      user_id: userId
    }

    const result = await Api.getStats(payload)
    return result as unknown as StatsData
  }

  const fetchOFPUserStatsData = async () => {
    const payload = {
      fantasy_group_id: selectedFantasyGroupIdFilter?.value,
      user_id: userId,
      period: selectedStatsFilter?.value
    }

    const result = await Api.getOFPStats(payload)
    return result as APIResult
  }

  const {
    data: apiData,
    isLoading: statsLoading,
    refetch
  } = useQuery({
    queryKey: ['game-stats', selectedStatsFilter?.value, selectedMiniGameTypeFilter?.value],
    queryFn: fetchUserStatsData,
    retry: 3,
    retryDelay: 1000
  })

  const {
    data: OFPdata,
    isLoading: OFPstatsLoading,
    refetch: OFPrefetch
  } = useQuery({
    queryKey: ['ofp-game-stats', selectedStatsFilter?.value, selectedFantasyGroupIdFilter?.value],
    queryFn: fetchOFPUserStatsData,
    retry: 3,
    retryDelay: 1000
  })

  const { ratios } = apiData?.data?.[0] || {}
  const { ratios: OFPratios } = OFPdata?.msg?.data?.[0] || {}

  const { mapRatiosToKeys, mapOFPDataToKeys } = useMapGameStats()

  const getGameStats = useCallback(() => {
    refetch()
  }, [refetch])

  const getOFPGameStats = useCallback(() => {
    OFPrefetch()
  }, [])

  const isOfp = shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP

  const Stats = useMemo(() => {
    if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP) {
      const updatedData = mapOFPDataToKeys(OFPratios)
      return updatedData ? <OFPStats data={updatedData} /> : <OFPStats data={InitialOFPStatsData} />
    } else {
      const updatedData = mapRatiosToKeys(ratios?.[0])
      if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD) {
        return updatedData ? <AofStats data={updatedData} /> : <AofStats data={InitialStatsData} />
      }
      return updatedData ? <RingStats data={updatedData} /> : <RingStats data={InitialStatsData} />
    }
  }, [shotsGameType, ratios])

  useEffect(() => {
    if (isOfp) {
      getOFPGameStats()
    } else {
      getGameStats()
    }
  }, [shotsGameType, userId, selectedStatsFilter, selectedMiniGameTypeFilter, selectedFantasyGroupIdFilter, getGameStats])

  return (
    <View style={styles.Container}>
      <StatsFilters
        gameStatsFilters={gameStatsFilters.filters}
        gameStatsGameTypeFilters={isOfp ? fantasyGroupIdFilters.filters : miniGameTypeFilters.filters}
        getStats={isOfp ? getOFPGameStats : getGameStats}
        selectedFilter={selectedStatsFilter}
        setSelectedFilter={setSelectedStatsFilter}
        selectedGameTypeFilter={isOfp ? selectedFantasyGroupIdFilter : selectedMiniGameTypeFilter}
        setSelectedGameTypeFilter={isOfp ? setSelectedFantasyGroupIdFilter : setSelectedMiniGameTypeFilter}
      />
      <View style={styles.Wrapper}>{Stats}</View>
    </View>
  )
}

export const GameStats = memo(GameStatsComponent)
