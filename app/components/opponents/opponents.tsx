import { Api, AppConfig } from '@poker-shots/services'
import { colors } from '@poker-shots/theme'
import React, { useCallback, useMemo, useState } from 'react'
import { View, ActivityIndicator, Text } from 'react-native'
import { useQuery } from '@tanstack/react-query'
import { styles } from './opponents.styles'
import { webStyles } from './opponents.web.styles'
import { OpponentsOverview } from './opponents-overview/opponents-overview'
import PlayerStatsCard from './player-stats-card/player-stats-card'
import { Switch } from '../switch'
import { CustomFlashList } from '../custom-flash-list/custom-flash-list'
import { Device } from '@baazi-games/rn-utils-device'

export const Opponents = () => {
  const [toggleValue, setToggleValue] = useState(true)
  const isWinner = toggleValue ? 'looser' : 'winner'
  const isWeb = Device.isWeb
  const currentStyles = isWeb ? webStyles : styles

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

  const renderToggleComponent = useCallback(
    () => (
      <View style={currentStyles.ToggleContainer}>
        <Text style={currentStyles.ToggleDescText}>
          Compare with Top 10 {toggleValue ? 'Winners' : 'Winners'} vs Me
        </Text>
        {isWeb
          ? (
            <div className="toggle-switch">
              <input
                type="checkbox"
                id="winners-switch"
                checked={toggleValue}
                onChange={() => setToggleValue(!toggleValue)}
              />
              <label htmlFor="winners-switch">Winners</label>
            </div>
          )
          : (
            <Switch
              value={toggleValue}
              activeTrackColor={colors.palette.blue235}
              inActiveTrackColor={colors.palette.blue235}
              onValueChange={setToggleValue}
              style={currentStyles.ToggleStyle}
              toggleTextValue={toggleValue ? 'Loosers' : 'Winners'}
              toggleTextStyle={toggleValue ? currentStyles.ToggleTextONStyle : currentStyles.ToggleTextOFFStyle}
            />
          )}
      </View>
    ),
    [toggleValue, currentStyles]
  )

  if (errorInOpponentStats) {
    return (
      <View style={currentStyles.LoaderContainer}>
        <Text style={currentStyles.NoDataText}>No Data Available</Text>
      </View>
    )
  }

  if (loadingOpponentStats || loadingOpponentOverallStats) {
    return (
      <>
        {renderToggleComponent()}
        <View style={currentStyles.LoaderContainer}>
          <ActivityIndicator size={'large'} color={colors.palette.blue67} />
        </View>
      </>
    )
  }

  const renderComponent = ({ item, index }) => (
    <View style={currentStyles.ListItemContainer} key={`${item.opponentUserName}${index}`}>
      <PlayerStatsCard cardInfo={item} />
    </View>
  )

  const listHeaderComponent = () => (
    <OpponentsOverview
      info={opponentOverallStatsData}
      listTitle={`Your Opponents (${opponentCount})`}
      opponentCount={opponentCount}
      isWeb={isWeb}
    />
  )

  // For web rendering
  if (isWeb && chartData?.length) {
    return (
      <View style={currentStyles.Container}>
        {renderToggleComponent()}
        <div className="opponents-stats-container">
          {listHeaderComponent()}
          <div className="opponents-list">
            {chartData.map((item, index) => renderComponent({ item, index }))}
          </div>
        </div>
      </View>
    )
  }

  return (
    <View style={currentStyles.Container}>
      {renderToggleComponent()}
      {opponentCount > 0 && chartData?.length
        ? (
          <CustomFlashList
            data={chartData}
            renderItem={renderComponent}
            ListHeaderComponent={listHeaderComponent}
            keyExtractor={(item, index) => `${item.opponentUserName}${index}`}
          />
        )
        : (
          <View style={currentStyles.LoaderContainer}>
            <Text style={currentStyles.NoDataText}>No Data Available</Text>
          </View>
        )}
    </View>
  )
}