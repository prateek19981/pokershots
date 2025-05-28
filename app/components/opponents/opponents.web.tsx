import { Api, AppConfig } from '@poker-shots/services'
import { colors } from '@poker-shots/theme'
import React, { useCallback, useMemo, useState } from 'react'
import { View, ActivityIndicator, Text } from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { webStyles } from './opponents.module.styles'
import { OpponentsOverview } from './opponents-overview/opponents-overview'
import { PlayerStatsCard } from './player-stats-card/player-stats-card'
import WebSwitch from '../webSwitch'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import classes from './opponents.module.css'
import { EmptyMessage } from '../empty-message'

export const Opponents = () => {
  const [toggleValue, setToggleValue] = useState(true)
  const isWinner = toggleValue ? 'winner' : 'looser'

  const fetchOpponentStats = async () => {
    const result = await Api.getOpponentStats({ user_id: AppConfig.userId, opponent: isWinner })
    return result.msg
  }

  const {
    data: opponentStats,
    isLoading: loadingOpponentStats,
    error: errorInOpponentStats
  } = useQuery({
    queryKey: [isWinner],
    queryFn: fetchOpponentStats
  })

  const { opponentUserIds, chartData } = opponentStats || {}

  const fetchOpponentOverallStats = async () => {
    const result = await Api.getOpponentOverallStats({
      opponent_user_id: opponentUserIds,
      user_id: AppConfig.userId
    })
    return result
  }

  const opponentCount = useMemo(() => opponentUserIds?.length, [opponentUserIds])

  const {
    data: opponentOverallStats,
    isLoading: loadingOpponentOverallStats,
    error: errorInOpponentOverallStats
  } = useQuery({
    queryKey: [opponentUserIds?.join(',')],
    queryFn: fetchOpponentOverallStats,
    enabled: !!opponentUserIds?.length
  })

  const { msg: opponentOverallStatsData } = opponentOverallStats || {}

  const onToggleClick = (toggleValue) => {
    setToggleValue(toggleValue)
    createGAEvent(GA_EVENT_NAMES.WINNER_LOOSER_TOGGLE_CLICKED, {
      filterName: GA_FILTER_NAME.WINNER_LOOSER_TOGGLE,
      filterValue: toggleValue ? 'looser' : 'winner',
      screenName: GA_SCREEN_NAMES.OPPONENTS
    })
  }

  const renderToggleComponent = useCallback(
    () => (
      <View style={webStyles.ToggleContainer}>
        <Text style={webStyles.ToggleDescText}>Compare with Top 10 {toggleValue ? 'Losers' : 'Winners'} vs Me</Text>
        <WebSwitch value={toggleValue} toggleTextValue={toggleValue ? 'Losers' : 'Winners'} onValueChange={onToggleClick} />
      </View>
    ),
    [toggleValue, webStyles]
  )

  if (errorInOpponentStats) {
    return (
      <View style={webStyles.LoaderContainer}>
        <Text style={webStyles.NoDataText}>No Data Available</Text>
      </View>
    )
  }

  if (loadingOpponentStats || loadingOpponentOverallStats) {
    return (
      <>
        <View style={webStyles.LoaderContainer}>
          <ActivityIndicator size={'large'} color={colors.palette.blue67} />
        </View>
      </>
    )
  }

  const renderComponent = ({ item, index }) => (
    <View style={webStyles.ListItemContainer} key={`${item.opponentUserName}${index}`}>
      <PlayerStatsCard cardInfo={item} />
    </View>
  )

  const listHeaderComponent = () => (
    <OpponentsOverview info={opponentOverallStatsData} listTitle={`Your Opponents (${opponentCount})`} opponentCount={opponentCount} />
  )

  return (
    <>
      <View style={[webStyles.CompareHeader, { $$css: true, _: classes.shadow }]}>{renderToggleComponent()}</View>
      <View style={webStyles.Container}>
        <View>
          {opponentCount > 0 && chartData?.length > 0 ? listHeaderComponent() : null}
          <View style={webStyles.ListContainer}>
            {opponentCount > 0 && chartData?.length > 0 ? (
              chartData.map((item, index) => renderComponent({ item, index }))
            ) : (
              <View style={{ paddingBottom: 16, marginBottom: 16 }}>
                <EmptyMessage message="No Data Available" />
              </View>
            )}
          </View>
        </View>
      </View>
    </>
  )
}
