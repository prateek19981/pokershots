import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { ProfitLossResponse } from './game-sessions.props'
import { ButtonTypes, ProfitLossHeader } from './chart-header/chart-header'
import { SVGS } from '@poker-shots/assets'
import { CustomLineChart, CustomTouchableOpacity, EmptyMessage } from '@poker-shots/components'
import React from 'react'
import { Device } from '@poker-shots/utils'
import moment from 'moment'
import { styles } from './game-sessions.style'
import { Text, View } from 'react-native'
import { colors } from '@poker-shots/theme'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { getToolTipMessage } from './profit-loss-chart.helpers'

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
  isEVchartClicked,
  sessionEndTime,
  graphType,
  screenName = '',
  filterName = '',
  isBBToggled = false,
  tooltipLabelKey = '',
  isSessionDetails = false,
  toolTipContainerStyle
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
  isEVchartClicked?: boolean
  sessionEndTime?: number
  isBBToggled?: boolean
  graphType?: string
  screenName?: string
  filterName?: string
  tooltipLabelKey?: string
  isSessionDetails?: boolean
  toolTipContainerStyle?: any
}) => {
  const [isBB, toggleBB] = useState(isBBToggled)
  const [type, switchType] = useState<keyof typeof ButtonTypes>(graphType || ButtonTypes.sessions)
  const [isEvChart, setIsEvChart] = useState(isEvChartData || isEVchartClicked)

  const isShowTypeButton = !sessionId
  const fetchProfitLossData = async (): Promise<ProfitLossResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      start_date: startDate,
      end_date: endDate,
      graph_type: graphType || type,
      group_by: isBB ? 'bb' : 'amount',
      ev_chart: isEvChart,
      session_end_time: sessionEndTime,
      ...(sessionId && { session_id: sessionId })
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
  const getXTitle = (count) => {
    const graphTypeTitle = graphType || type
    const handsCountTitleText = graphTypeTitle === 'hands' ? `Hands (${count})` : ''
    if (isHands) {
      return handsCountTitleText
    }
    if (graphTypeTitle == 'sessions') {
      return `Sessions (${count})`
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
    queryKey: [
      `cashgame-profit-loss-${startDate}-${endDate}-${type}-${graphType}-${isBB}-${sessionId}-${tournamentId}-${isEvChart}-${isTournament}`
    ],
    queryFn: isTournament ? fetchProfitLossDataTournament : fetchProfitLossData
  })

  const isEmptyData = useMemo(() => profitLossData?.labels?.length === 0, [profitLossData])
  const average = useMemo(() => profitLossData?.avgProfitLoss, [profitLossData])
  const totalProfitLoss = useMemo(() => profitLossData?.formattedSumProfitLoss, [profitLossData])
  const totalGraphPoints = useMemo(() => profitLossData?.points_count, [profitLossData]) || 0

  const isWinning = totalProfitLoss > 0 || parseInt(totalProfitLoss, 10) > 0

  const graphDataSet = useMemo(() => {
    const nonEvDataSet = [
      {
        data: profitLossData?.graphData?.map((tophand) => parseInt(tophand)) ?? [0, 0],
        color: (opacity = 1) => colors.palette.blue04, // Blue Line
        strokeWidth: 1
      }
    ]

    const evDataSet = [
      {
        data: profitLossData?.avGraphData?.length > 0 ? profitLossData?.avGraphData?.map((tophand) => parseInt(tophand) || 0) : [0, 0],
        color: (opacity = 1) => colors.palette.blue04, // Green
        strokeWidth: 1
      },
      {
        data: profitLossData?.evGraphData?.length > 0 ? profitLossData?.evGraphData?.map((tophand) => parseInt(tophand) || 0) : [0, 0],
        color: (opacity = 1) => colors.palette.green22, // Red
        strokeWidth: 1
      }
    ]

    return {
      datasets: !(isEvChartData || isEvChart) ? nonEvDataSet : evDataSet,
      labels: profitLossData?.labels?.map((label) => `${label}`) ?? [0],
      YAxisLabels: profitLossData?.formattedYAxisLabels ?? ['0'],
      YAxisLabelsValues: profitLossData?.YAxisLabels ?? [0]
    }
  }, [profitLossData, isEvChart, isEvChartData, type])

  const ChartHeader = () => (
    <View style={[styles.ChartHearderContainer, isExpanded ? styles.VerticalChartHearder : styles.HorizontalChartHeader]}>
      <Text style={styles.ChartHeaderText}>
        Profit & Loss: <Text style={isWinning ? styles.ChartHeaderSubTextWin : styles.ChartHeaderSubTextLoss}>{totalProfitLoss}</Text>
      </Text>
      <CustomTouchableOpacity
        onPress={() => {
          onHandleExpand(!isExpanded, isEvChart, graphType || type, isBB)
          createGAEvent(GA_EVENT_NAMES.EXPAND_EV_CHART_BUTTON_CLICKED, {
            filterValue: !isExpanded,
            screenName: screenName || (isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME)
          })
        }}
      >
        <View style={styles.IconContainer}>{!isExpanded ? <SVGS.ExpandIcon /> : <SVGS.ShrinkIcon />}</View>
      </CustomTouchableOpacity>
    </View>
  )

  const isValidDataset = (datasets) => {
    if (isEvChart || isEvChartData || datasets.length > 1) {
      const avGraphData = datasets[0]?.data?.length === 0
      const evGraphData = datasets[1]?.data?.length === 0
      return !(avGraphData && evGraphData)
    }
    if (datasets.length === 1) {
      return !(datasets[0]?.data?.length === 0)
    }
    return true
  }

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
    const lineChartWidth = isExpanded
      ? Device.screenHeight - Device.tabBarHeight
      : Device.screenWidth * Math.ceil(graphDataSet.labels.length / 10)
    return (
      <View style={[styles.ChartHeaderContainer, isExpanded && styles.verticalHeader, isEvChartData && styles.evChartHeaderContainer]}>
        <ProfitLossHeader
          isShowTypeButton={isShowTypeButton}
          isTournament={isTournament}
          toggleBB={onBBToggle}
          peakProfitLoss={profitLossData?.peakProfitLoss}
          isBB={isBB}
          type={type}
          switchType={(v) => onSwitchChart(v)}
          dateRange={dateRange}
          shouldShowHandsLabel={shouldShowHandsLabel}
          isExpanded={isExpanded}
          isEvChart={isEvChart}
          setIsEvChart={onEVChartClick}
          isSessionDetails={isSessionDetails}
          isEvChartData={isEvChartData}
          endDate={endDate}
          tooltipLabelKey={tooltipLabelKey}
          tooltipMessage={getToolTipMessage({ isEv: isEvChart, key: tooltipLabelKey, isTournament })}
          toolTipContainerStyle={toolTipContainerStyle}
        />
        {isEmptyData || !isValidDataset(graphDataSet.datasets) ? (
          <EmptyMessage />
        ) : (
          <CustomLineChart
            chartWidth={lineChartWidth}
            datasets={graphDataSet.datasets}
            labels={graphDataSet.labels}
            withShadow={true}
            yAxisPrefix={isBB ? 'BB' : '₹'}
            customChartStyle={styles.chartContainer}
            xTitle={getXTitle(totalGraphPoints)}
            yTitle="y title"
            sessionCount={totalGraphPoints}
            isLoading={isLoading}
            customHeader={ChartHeader}
            average={average}
            isExpanded={isExpanded}
            isEvChartData={isEvChartData}
            YAxisLabels={graphDataSet?.YAxisLabels}
            YAxisLabelsValues={graphDataSet?.YAxisLabelsValues}
          />
        )}
      </View>
    )
  }, [isLoading, graphDataSet, isTournament, isBB, type, isEmptyData, isExpanded])

  return <>{ChartComponent}</>
}
