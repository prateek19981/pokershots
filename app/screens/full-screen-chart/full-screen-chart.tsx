import { View } from 'react-native'

import { ProfitLossChart } from '../game-sessions/profit-loss-charts'
import { useNavigation } from '@react-navigation/native'
import { styles } from './full-screen-chart-style'

export const FullScreenChart = (props) => {
  const {
    startDate,
    endDate,
    isTournament,
    handsCount,
    totalSessionsCount = 0,
    setIsExpanded,
    shouldShowHandsLabel = false,
    isHands = false,
    sessionId = '',
    tournamentId = '',
    isEvChartData = false,
    isEVchartClicked = false,
    isBBToggled,
    onClickShrink,
    sessionEndTime,
    graphType,
    tooltipLabelKey
  } = props?.route?.params || {}
  const navigation = useNavigation()

  const onClickExpand = (isExpanded, isEvChart) => {
    setIsExpanded(false)
    onClickShrink(isEvChart)
    navigation.goBack()
  }

  return (
    <View style={styles.ChartContainer}>
      <ProfitLossChart
        startDate={startDate}
        endDate={endDate}
        isTournament={isTournament}
        handsCount={handsCount}
        sessionCount={totalSessionsCount}
        shouldShowHandsLabel={shouldShowHandsLabel}
        isHands={isHands}
        sessionId={sessionId}
        tournamentId={tournamentId}
        onHandleExpand={onClickExpand}
        isExpanded={true}
        isEvChartData={isEvChartData}
        isBBToggled={isBBToggled}
        isEVchartClicked={isEVchartClicked}
        sessionEndTime={sessionEndTime}
        graphType={graphType}
        tooltipLabelKey={tooltipLabelKey}
        toolTipContainerStyle={{ width: 220, maxHeight: 147, left: 160 }}
      />
    </View>
  )
}
