import { Api, AppConfig } from '@poker-shots/services'
import { colors } from '@poker-shots/theme'
import React, { useCallback, useMemo, useState } from 'react'
import { View, ActivityIndicator, Text } from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { styles } from './opponents.styles'
import { OpponentsOverview } from './opponents-overview/opponents-overview'
import { PlayerStatsCard } from './player-stats-card/player-stats-card'
import { Switch } from '../switch'
import { CustomFlashList } from '../custom-flash-list/custom-flash-list'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'

export const Opponents = () => {
  const [toggleValue, setToggleValue] = useState(true)
  const isWinner = toggleValue ? 'looser' : 'winner'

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

  const { opponentUserIds, chartData } = opponentStats || { opponentUserIds: [], chartData: [] }

  const fetchOpponentOverallStats = async () => {
    const result = await Api.getOpponentOverallStats({
      opponent_user_id: opponentUserIds,
      user_id: AppConfig.userId
    })
    return result
  }

  const opponentCount = useMemo(() => opponentUserIds?.length || 0, [opponentUserIds])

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
      <View style={styles.ToggleContainer}>
        <Text style={styles.ToggleDescText}>Compare with Top 10 {toggleValue ? 'Loosers' : 'Winners'} vs Me</Text>
        <Switch
          value={toggleValue}
          activeTrackColor={colors.palette.blue235}
          inActiveTrackColor={colors.palette.blue235}
          onValueChange={onToggleClick}
          style={styles.ToggleStyle}
          toggleTextValue={toggleValue ? 'Loosers' : 'Winners'}
          toggleTextStyle={toggleValue ? styles.ToggleTextONStyle : styles.ToggleTextOFFStyle}
        />
      </View>
    ),
    [toggleValue, styles]
  )

  if (errorInOpponentStats) {
    return (
      <View style={styles.LoaderContainer}>
        <Text style={styles.NoDataText}>No Data Available</Text>
      </View>
    )
  }

  if (loadingOpponentStats || loadingOpponentOverallStats) {
    return (
      <>
        {renderToggleComponent()}
        <View style={styles.LoaderContainer}>
          <ActivityIndicator size={'large'} color={colors.palette.blue67} />
        </View>
      </>
    )
  }

  const renderComponent = ({ item, index }) => (
    <View style={styles.ListItemContainer} key={`${item.opponentUserName}${index}`}>
      <PlayerStatsCard cardInfo={item} />
    </View>
  )

  const listHeaderComponent = () => (
    <View>
      <OpponentsOverview info={opponentOverallStatsData} listTitle={`Opponents (${opponentCount})`} opponentCount={opponentCount} />
    </View>
  )

  return (
    <View style={styles.Container}>
      {renderToggleComponent()}
      {opponentCount > 0 && chartData.length > 0 ? (
        <CustomFlashList
          data={chartData}
          renderItem={renderComponent}
          ListHeaderComponent={listHeaderComponent}
          keyExtractor={(item, index) => `${item.opponentUserName}${index}`}
        />
      ) : (
        <View style={styles.LoaderContainer}>
          <Text style={styles.NoDataText}>No Data Available</Text>
        </View>
      )}
    </View>
  )
}
