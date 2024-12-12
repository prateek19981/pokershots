import { Api } from '@baazi-games/poker-shots/services'
import { colors } from 'app/theme/colors'
import React, { useCallback, useState } from 'react'
import { View, ActivityIndicator, Text } from 'react-native'
import { useQueries } from '@tanstack/react-query'
import { styles } from './opponents.styles'
import { OpponentsOverview } from './opponents-overview/opponents-overview'
import PlayerStatsCard from './player-stats-card/player-stats-card'
import { Switch } from '../switch'
import { CustomFlashList } from '../custom-flash-list/custom-flash-list'

interface OpponentsProps {
  tabName: string
}

export const Opponents = (props: OpponentsProps) => {
  const [toggleValue, setToggleValue] = useState(true)

  const fetchOpponentStats = async () => {
    const result = await Api.getOpponentStats({ user_id: '4045271', opponent: toggleValue ? 'winner' : 'looser' })
    return result
  }

  const fetchOpponentOverallStats = async () => {
    const result = await Api.getOpponentOverallStats({
      opponent_user_id: [3002715, 3422414, 3184369, 992540, 666440, 1593096, 3231828, 3190664, 4354755, 3292953],
      user_id: 4045271
    })
    return result
  }

  const results = useQueries({
    queries: [
      {
        queryKey: [toggleValue ? 'winner' : 'looser'],
        queryFn: fetchOpponentStats
      },
      {
        queryKey: ['overallStats'],
        queryFn: fetchOpponentOverallStats
      }
    ]
  })

  const [opponentStatsResult, opponentOverallStatsResult] = results || {}

  const { data: opponentStats, isLoading: loadingOpponentStats, error: errorInOpponentStats } = opponentStatsResult || {}
  const {
    data: opponentOverallStats,
    isLoading: loadingOpponentOverallStats,
    error: errorInOpponentOverallStats
  } = opponentOverallStatsResult || {}

  const { msg: opponentStatsData } = opponentStats || []
  const { msg: opponentOverallStatsData } = opponentOverallStats || {}

  const renderToggleComponent = useCallback(() => {
    return (
      <View style={styles.ToggleContainer}>
        <Text style={styles.ToggleDescText}>Compare top 10 {toggleValue? "winners" : "opponents"} vs me</Text>
        <Switch
          value={toggleValue}
          activeTrackColor={colors.palette.blue235}
          inActiveTrackColor={colors.palette.blue235}
          onValueChange={setToggleValue}
          style={styles.ToggleStyle}
          toggleTextValue={toggleValue ? 'Winners' : 'Opponents'}
          toggleTextStyle={toggleValue ? styles.ToggleTextONStyle : styles.ToggleTextOFFStyle}
        />
      </View>
    )
  }, [toggleValue])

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

  const renderComponent = ({ key, item }) => {
    return (
      <View style={styles.ListItemContainer}>
        <PlayerStatsCard cardInfo={item} />
      </View>
    )
  }


  const listHeaderComponent = () => {
    return <OpponentsOverview info={opponentOverallStatsData} listTitle={toggleValue ? 'Your Opponents (10)' : 'Winners (10)'} />
  }

  return (
    <>
      {renderToggleComponent()}
      {opponentStatsData?.length ? (
        <CustomFlashList
          data={opponentStatsData}
          renderItem={renderComponent}
          ListHeaderComponent={listHeaderComponent}
          keyExtractor={(item, index) => `${item.opponentUserName}${index}`}
        />
      ) : null}
    </>
  )
}
