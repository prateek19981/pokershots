import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { ProfitLossResponse } from './game-sessions.props'
import { ButtonTypes, ProfitLossHeader } from './chart-header/chart-header'
import { CustomLineChart, EmptyMessage, ShimmerCardLoader } from '@poker-shots/components'
import React from 'react'
import { Device } from '@poker-shots/utils'
import moment from 'moment'
import { styles } from './game-sessions.style'
import { Text, View } from 'react-native'

export const ProfitLossChart = ({
  startDate,
  endDate,
  isTournament,
  sessionId,
  sessionCount = 0,
  handsCount,
  isHands
}: {
  startDate?: string
  endDate?: string
  isTournament: boolean
  sessionId?: string
  sessionCount?: number
  handsCount?: number
  isHands?: boolean
}) => {
  const [isBB, toggleBB] = useState(false)
  const [type, switchType] = useState<keyof typeof ButtonTypes>(ButtonTypes.sessions)

  const isShowTypeButton = !sessionId

  const fetchProfitLossData = async (): Promise<ProfitLossResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      session_id: sessionId,
      start_date: startDate,
      end_date: endDate,
      graph_type: isShowTypeButton ? type : ButtonTypes.hands,
      group_by: isBB ? 'bb' : 'amount'
    }
    const result = await Api.getProfitLoss(payload)
    return result?.msg as ProfitLossResponse
  }
  const getXTitle = (type) => {
    if (type == 'sessions' && !isHands) {
      return sessionCount ? `Sessions (${sessionCount})` : ''
    } else if (isHands) {
      return handsCount ? `Hands (${handsCount})` : ''
    } else {
      return 'Hands'
    }
  }

  const dateRange = useMemo(() => {
    if (startDate && endDate) {
      return `${moment(startDate)?.format('DD MMM')} - ${
        moment(endDate).isSame(moment(), 'day') ? 'Today' : moment(endDate)?.format('DD MMM\' YY')
      }`
    }
    return ''
  }, [startDate, endDate])

  const { data: profitLossData, isLoading } = useQuery<ProfitLossResponse>({
    queryKey: [`cashgame-profit-loss-${startDate}-${endDate}-${type}-${isBB}-${sessionId}`],
    queryFn: fetchProfitLossData
  })

  const isEmptyData = useMemo(() => profitLossData?.labels?.length === 0, [profitLossData])

  const graphDataSet = useMemo(
    () => ({
      datasets: [
        {
          data: profitLossData?.graphData?.map((tophand) => parseInt(tophand)) ?? [],
          color: (opacity = 1) => `rgba(0, 0, 255, ${opacity})`, // Blue Line
          strokeWidth: 1
        }
      ],
      labels: profitLossData?.labels?.map((label) => `${label}`) ?? []
    }),
    [profitLossData]
  )

  const ChartHeader = () => <Text style={styles.chartHeaderText}>Profit & Loss: <Text style={styles.chartHeaderSubText}>-</Text></Text>

  const ChartComponent = useMemo(
    () =>
      isLoading
        ? (
          <ShimmerCardLoader />
        )
        : (
          <View style={{ justifyContent: 'flex-start' }}>
            <ProfitLossHeader
              isShowTypeButton={isShowTypeButton}
              isTournament={isTournament}
              toggleBB={() => toggleBB((v) => !v)}
              isBB={isBB}
              type={type}
              switchType={switchType}
              dateRange={dateRange}
            />
            {isEmptyData
              ? (
                <EmptyMessage />
              )
              : (
                <CustomLineChart
                  chartWidth={Device.screenWidth * Math.ceil(graphDataSet.labels.length / 10)}
                  datasets={graphDataSet.datasets}
                  labels={graphDataSet.labels}
                  withShadow={true}
                  yAxisSuffix={isBB ? 'BB' : '₹'}
                  customChartStyle={styles.chartContainer}
                  xTitle={getXTitle(type)}
                  yTitle="y title"
                  sessionCount={sessionCount}
                  isLoading={isLoading}
                  customHeader={ChartHeader}
                />
              )}
          </View>
        ),
    [isLoading, graphDataSet, isTournament, isBB, type, isEmptyData]
  )

  return <>{ChartComponent}</>
}
