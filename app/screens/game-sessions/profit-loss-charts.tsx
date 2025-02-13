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
import { colors } from '@poker-shots/theme'

export const ProfitLossChart = ({
  startDate,
  endDate,
  isTournament,
  sessionId,
  tournamentId,
  sessionCount = 0,
  handsCount,
  isHands,
  shouldShowHandsLabel
}: {
  startDate?: string
  endDate?: string
  isTournament: boolean
  sessionId?: string
  tournamentId?: string
  sessionCount?: number
  handsCount?: number
  isHands?: boolean
  shouldShowHandsLabel?: boolean
}) => {
  const [isBB, toggleBB] = useState(false)
  const [type, switchType] = useState<keyof typeof ButtonTypes>(ButtonTypes.sessions)

  const isShowTypeButton = !sessionId

  const fetchProfitLossData = async (): Promise<ProfitLossResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      start_date: startDate,
      end_date: endDate,
      group_by: isBB ? 'bb' : 'amount'
    }
    const result = await Api.getProfitLoss(payload)
    return result?.msg as ProfitLossResponse
  }

  const fetchProfitLossDataTournament = async (): Promise<ProfitLossResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      start_date: startDate,
      end_date: endDate,
      group_by: isBB ? 'bb' : 'amount'
    }
    const result = await Api.getProfitLossTournaments(payload)
    return result?.msg as ProfitLossResponse
  }
  const getXTitle = (type) => {
    const handsCountTitleText = handsCount ? `Hands (${handsCount})` : ''
    if (isHands) {
      return handsCountTitleText
    }
    if (type == 'sessions') {
      return `Sessions (${sessionCount})`
    } else {
      return handsCountTitleText
    }
  }

  const dateRange = useMemo(() => {
    if (startDate && endDate) {
      return `${moment(startDate)?.format('DD MMM')} - ${
        moment(endDate).isSame(moment(), 'day') ? 'Today' : moment(endDate)?.format("DD MMM' YY")
      }`
    }
    return ''
  }, [startDate, endDate])

  const { data: profitLossData, isLoading } = useQuery<ProfitLossResponse>({
    queryKey: [`cashgame-profit-loss-${startDate}-${endDate}-${type}-${isBB}-${sessionId}-${tournamentId}`],
    queryFn: isTournament ? fetchProfitLossDataTournament : fetchProfitLossData
  })

  const isEmptyData = useMemo(() => profitLossData?.labels?.length === 0, [profitLossData])
  const average = useMemo(() => profitLossData?.avgProfitLoss, [profitLossData])
  const totalProfitLoss = useMemo(() => profitLossData?.formattedSumProfitLoss, [profitLossData])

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

  const ChartHeader = () => (
    <Text style={styles.ChartHeaderText}>
      Profit & Loss: <Text style={styles.ChartHeaderSubText}>{totalProfitLoss}</Text>
    </Text>
  )

  const ChartComponent = useMemo(
    () =>
      isLoading ? (
        <ShimmerCardLoader />
      ) : (
        <View style={{ justifyContent: 'flex-start', backgroundColor: colors.palette.grayF9 }}>
          <ProfitLossHeader
            isShowTypeButton={isShowTypeButton}
            isTournament={isTournament}
            toggleBB={() => toggleBB((v) => !v)}
            isBB={isBB}
            type={type}
            switchType={switchType}
            dateRange={dateRange}
            shouldShowHandsLabel={shouldShowHandsLabel}
          />
          {isEmptyData ? (
            <EmptyMessage />
          ) : (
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
              average={average}
            />
          )}
        </View>
      ),
    [isLoading, graphDataSet, isTournament, isBB, type, isEmptyData]
  )

  return <>{ChartComponent}</>
}
