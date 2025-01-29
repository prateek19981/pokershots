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


export const ProfitLossChart = ({ startDate, endDate, isTournament, sessionId, sessionCount }: { startDate?: string; endDate?: string; isTournament: boolean; sessionId?: string, sessionCount?: number }) => {
  const [isRupee, toggleRupee] = useState(false)
  const [type, switchType] = useState<keyof typeof ButtonTypes>(ButtonTypes.sessions)

  const isShowTypeButton = !sessionId

  const fetchProfitLossData = async (): Promise<ProfitLossResponse> => {
    const payload = {
      'user_id': AppConfig.userId,
      'session_id': sessionId,
      'start_date': startDate,
      'end_date': endDate,
      'graph_type': isShowTypeButton ? type : ButtonTypes.hands,
      'group_by': isRupee ? 'amount' : 'bb'
    }
    const result = await Api.getProfitLoss(payload)
    return result?.msg as ProfitLossResponse
  }
  const getXTitle = (type) => {
    if (type == 'sessions'){
      return `Sessions (${sessionCount ? `${sessionCount}` : ''})`
    }
    else {
      return 'Hands'
    }
  }

  const dateRange = useMemo(() => {
    if (startDate && endDate) {
      return `${moment(startDate)?.format('DD MMM')} - ${moment(endDate).isSame(moment(), 'day') ? 'Today' : moment(endDate)?.format('DD MMM\' YY')}`
    }
    return ''
  }, [startDate, endDate])

  const { data: profitLossData, isLoading } = useQuery<ProfitLossResponse>({
    queryKey: [`cashgame-profit-loss-${startDate}-${endDate}-${type}-${isRupee}-${sessionId}`],
    queryFn: fetchProfitLossData
  })

  const isEmptyData = useMemo(() => (profitLossData?.labels?.length === 0), [profitLossData])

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

  const ChartComponent = useMemo(() => isLoading
    ? (
      <ShimmerCardLoader />
    )
    : (
      <React.Fragment>
        <ProfitLossHeader isShowTypeButton={isShowTypeButton} isTournament={isTournament} toggleRupee={() => toggleRupee(v => !v)} isRupee={isRupee} type={type} switchType={switchType} dateRange={dateRange} />
        {isEmptyData
          ? <EmptyMessage />
          : <CustomLineChart chartWidth={Device.screenWidth * (Math.ceil(graphDataSet.labels.length / 10))} datasets={graphDataSet.datasets} labels={graphDataSet.labels} withShadow={true} yAxisSuffix={isRupee ? '₹' : 'BB'} customChartStyle={styles.chartContainer} xTitle={getXTitle(type)} yTitle='y title'/>
        }
      </React.Fragment>
    ), [isLoading, graphDataSet, isTournament, isRupee, type, isEmptyData])

  return <>
    {ChartComponent}
  </>
}
