import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { ProfitLossResponse } from './game-sessions.props'
import { ButtonTypes, ProfitLossHeader } from './chart-header/chart-header'
import { SVGS } from '@poker-shots/assets'
import { CustomLineChart, CustomTouchableOpacity, EmptyMessage, ShimmerCardLoader } from '@poker-shots/components'
import React from 'react'
import { Device } from '@poker-shots/utils'
import moment from 'moment'
import { styles } from './game-sessions.style'
import { Text, View } from 'react-native'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'

export const ProfitLossChart = ({
  startDate,
  endDate,
  isTournament,
  sessionId,
  tournamentId,
  sessionCount = 0,
  handsCount,
  isHands,
  shouldShowHandsLabel,
  onHandleExpand,
  isExpanded,
  isEvChartData,
  screenName = '',
  filterName = ''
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
  onHandleExpand?: any
  isExpanded?: boolean
  isEvChartData?: boolean
  screenName?: string
  filterName?: string
}) => {
  const [isBB, toggleBB] = useState(false)
  const [type, switchType] = useState<keyof typeof ButtonTypes>(ButtonTypes.sessions)
  const [isEvChart, setIsEvChart] = useState(isEvChartData)

  const isShowTypeButton = !sessionId
  const fetchProfitLossData = async (): Promise<ProfitLossResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      start_date: startDate,
      end_date: endDate,
      graph_type: type,
      group_by: isBB ? 'bb' : 'amount',
      ev_chart: isEvChart,
      ...(sessionId && { sessionId })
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
    queryKey: [`cashgame-profit-loss-${startDate}-${endDate}-${type}-${isBB}-${sessionId}-${tournamentId}-${isEvChart}-${isTournament}`],
    queryFn: isTournament ? fetchProfitLossDataTournament : fetchProfitLossData
  })

  const isEmptyData = useMemo(() => profitLossData?.labels?.length === 0, [profitLossData])
  const average = useMemo(() => profitLossData?.avgProfitLoss, [profitLossData])
  const totalProfitLoss = useMemo(() => profitLossData?.formattedSumProfitLoss, [profitLossData])

  const graphDataSet = useMemo(() => {
    const nonEvDataSet = [
      {
        data: profitLossData?.graphData?.map((tophand) => parseInt(tophand)) ?? [],
        color: (opacity = 1) => `rgba(0, 0, 255, ${opacity})`, // Blue Line
        strokeWidth: 1
      }
    ]

    const evDataSet = [
      {
        data: profitLossData?.avGraphData?.map((tophand) => parseInt(tophand)) ?? [],
        color: (opacity = 1) => `rgba(22, 63, 101, ${opacity})`, // Green
        strokeWidth: 1
      },
      {
        data: profitLossData?.evGraphData?.map((tophand) => parseInt(tophand)) ?? [],
        color: (opacity = 1) => `rgba(213, 54, 73, ${opacity})`, // Red
        strokeWidth: 1
      }
    ]

    return {
      datasets: !(isEvChartData || isEvChart) ? nonEvDataSet : evDataSet,
      labels: profitLossData?.labels?.map((label) => `${label}`) ?? []
    }
  }, [profitLossData, isEvChart, isEvChartData])

  const handleExpandIconClick = () => {
    onHandleExpand(!isExpanded)
  }

  const ChartHeader = () => (
    <View style={[styles.ChartHearderContainer, isExpanded ? styles.VerticalChartHearder : styles.HorizontalChartHeader]}>
      <Text style={styles.ChartHeaderText}>
        Profit & Loss: <Text style={styles.ChartHeaderSubText}>{totalProfitLoss}</Text>
      </Text>
      <CustomTouchableOpacity
        onPress={() => {
          onHandleExpand(!isExpanded)
           createGAEvent(GA_EVENT_NAMES.EXPAND_EV_CHART_BUTTON_CLICKED, {
             filterValue: !isExpanded,
             screenName: screenName || (isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME)
           })
        }}
      >
        {!isExpanded ? <SVGS.ExpandIcon /> : <SVGS.ShrinkIcon />}
      </CustomTouchableOpacity>
    </View>
  )

  const onSwitchChart = (value) => {
    switchType(value)
    createGAEvent(GA_EVENT_NAMES.BUTTON_CLICKED, {
      filterName: filterName || GA_FILTER_NAME.PROFIT_LOSS_FILTER,
      filterValue: value,
      screenName: screenName || (isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME)
    })
  }

  const onBBToggle = () => {
    toggleBB((v) => !v)
    createGAEvent(GA_EVENT_NAMES.BB_RS_TOGGLE_CLICKED, {
      filterName: GA_FILTER_NAME.BB_RS_TOGGLE,
      filterValue: isBB,
      screenName: screenName || (isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME)
    })
  }

  const onEVChartClick = (value) => {
    setIsEvChart(value)
    createGAEvent(GA_EVENT_NAMES.EV_CHART_SHOW_CLICKED, {
      filterName: GA_FILTER_NAME.EV_CHART_SHOW,
      filterValue: value,
      screenName: screenName || (isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME)
    })
  }

  const ChartComponent = useMemo(() => {
    const lineChartWidth = isExpanded ? Device.screenHeight : Device.screenWidth * Math.ceil(graphDataSet.labels.length / 10)
    return isLoading ? (
      <ShimmerCardLoader />
    ) : (
      <View style={[styles.ChartHeaderContainer, isExpanded && styles.verticalHeader, isEvChartData && styles.evChartHeaderContainer]}>
        <ProfitLossHeader
          isShowTypeButton={isShowTypeButton}
          isTournament={isTournament}
          toggleBB={onBBToggle}
          isBB={isBB}
          type={type}
          switchType={(v) => onSwitchChart(v)}
          dateRange={dateRange}
          shouldShowHandsLabel={shouldShowHandsLabel}
          isExpanded={isExpanded}
          isEvChart={isEvChart}
          setIsEvChart={onEVChartClick}
          isEvChartData={isEvChartData}
        />
        {isEmptyData ? (
          <EmptyMessage />
        ) : (
          <CustomLineChart
            chartWidth={lineChartWidth}
            datasets={graphDataSet.datasets}
            labels={graphDataSet.labels}
            withShadow={true}
            yAxisSuffix={isBB ? 'BB' : '₹'}
            customChartStyle={styles.chartContainer}
            xTitle={getXTitle(type)}
            yTitle="y title"
            sessionCount={sessionCount || handsCount}
            isLoading={isLoading}
            customHeader={ChartHeader}
            average={average}
            isExpanded={isExpanded}
          />
        )}
      </View>
    )
  }, [isLoading, graphDataSet, isTournament, isBB, type, isEmptyData, isExpanded])

  return <>{ChartComponent}</>
}
