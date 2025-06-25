import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ProfitLossResponse } from './game-sessions.props'
import { ButtonTypes, ProfitLossHeader } from './chart-header/chart-header'
import { SVGS } from '@poker-shots/assets'
import { CustomLineChart, CustomTouchableOpacity, EmptyMessage, ShimmerCardLoader } from '@poker-shots/components'
import React from 'react'
import { Device } from '@poker-shots/utils'
import moment from 'moment'
import { styles } from './game-sessions.style'
import { Dimensions, Text, View } from 'react-native'
import { colors } from '@poker-shots/theme'
import classes from './game-sessions.module.css'
import { getToolTipMessage } from './profit-loss-chart.helpers'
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
  sessionEndTime,
  graphType,
  screenName = '',
  filterName = '',
  isSessionDetails = false,
  tooltipLabelKey = '',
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
  sessionEndTime?: number
  graphType?: string
  screenName?: string
  filterName?: string
  tooltipLabelKey?: string
  toolTipContainerStyle?: any
}) => {
  const [isBB, toggleBB] = useState(false)
  const [type, switchType] = useState<keyof typeof ButtonTypes>(ButtonTypes.sessions)
  const isShowTypeButton = !sessionId
  const componentRef = useRef(null) // Create a ref to the component
  const [chartComponentWidth, setChartComponentWidth] = useState(0) // State to store the width
  const [isEvChart, setIsEvChart] = useState(isEvChartData)

  // Function to calculate the width of the component
  const calculateWidth = () => {
    if (componentRef.current) {
      setChartComponentWidth(componentRef.current?.getBoundingClientRect().width) // Get the width
    }
  }

  useLayoutEffect(() => {
    calculateWidth()
  }, [])

  const fetchProfitLossData = async (): Promise<ProfitLossResponse> => {
    const payload = {
      user_id: AppConfig.userId,
      start_date: startDate,
      end_date: endDate,
      ev_chart: isEvChart,
      graph_type: graphType || type,
      group_by: isBB ? 'bb' : 'amount',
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
    queryKey: [`cashgame-profit-loss-${startDate}-${endDate}-${type}-${isBB}-${sessionId}-${tournamentId}-${isEvChart}-${isTournament}}`],
    queryFn: isTournament ? fetchProfitLossDataTournament : fetchProfitLossData,
    onSuccess: (data) => {
      console.log('ProfitLoss API Response:', {
        labels: data?.labels?.length,
        graphData: data?.graphData?.length,
        isLoading
      })
    }
  })

  const isValidDataset = (datasets) => {
    if (isEvChartData || datasets.length > 1) {
      const avGraphData = datasets[0]?.data?.length === 0
      const evGraphData = datasets[1]?.data?.length === 0
      return !(avGraphData && evGraphData)
    }
    return true
  }

  const isEmptyData = useMemo(() => profitLossData?.labels?.length === 0, [profitLossData])
  const average = useMemo(() => profitLossData?.avgProfitLoss, [profitLossData])
  const totalProfitLoss = useMemo(() => profitLossData?.formattedSumProfitLoss, [profitLossData])
  const isWinning = totalProfitLoss > 0 || parseInt(totalProfitLoss, 10) > 0
  const totalGraphPoints = useMemo(() => profitLossData?.points_count, [profitLossData]) || 0
  const graphDataSet = useMemo(
    () => ({
      datasets: !(isEvChartData || isEvChart)
        ? [
            {
              data: profitLossData?.graphData?.map((tophand) => parseInt(tophand)) ?? [],
              color: (opacity = 1) => colors.palette.blue04, // Blue Line
              strokeWidth: 1
            }
          ]
        : [
            {
              data: profitLossData?.avGraphData?.length > 0 ? profitLossData?.avGraphData?.map((tophand) => parseInt(tophand)) : [],
              color: (opacity = 1) => colors.palette.blue04, // Green
              strokeWidth: 1
            },
            {
              data: profitLossData?.evGraphData?.length > 0 ? profitLossData?.evGraphData?.map((tophand) => parseInt(tophand)) : [],
              color: (opacity = 1) => colors.palette.green22, // Red
              strokeWidth: 1
            }
          ],
      labels: profitLossData?.labels?.map((label) => `${label}`) ?? [],
      YAxisLabels: profitLossData?.formattedYAxisLabels ?? ['0'],
      YAxisLabelsValues: profitLossData?.YAxisLabels ?? [0]
    }),
    [profitLossData, isEvChartData, isEvChart, sessionCount]
  )

  const ChartHeader = () => (
    <View
      style={[
        styles.ChartHearderContainer,
        isExpanded ? styles.VerticalChartHearder : styles.HorizontalChartHeader,
        { $$css: true, _: classes.ChartHearderContainer }
      ]}
    >
      <Text style={styles.ChartHeaderText}>
        Profit & Loss: <Text style={isWinning ? styles.ChartHeaderSubTextWin : styles.ChartHeaderSubTextLoss}>{totalProfitLoss}</Text>
      </Text>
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
    const lineChartWidth = 900
    return (
      <View
        style={[
          styles.ChartHeaderContainer,
          isExpanded && styles.verticalHeader,
          isEvChartData ? styles.evChartHeaderContainer : { $$css: true, _: classes.HeaderContainer }
        ]}
        ref={componentRef}
      >
        <ProfitLossHeader
          isShowTypeButton={isShowTypeButton}
          isTournament={isTournament}
          toggleBB={onBBToggle}
          isBB={isBB}
          peakProfitLoss={profitLossData?.peakProfitLoss}
          type={type}
          switchType={(v) => onSwitchChart(v)}
          dateRange={dateRange}
          shouldShowHandsLabel={shouldShowHandsLabel}
          isExpanded={isExpanded}
          isEvChart={isEvChart}
          setIsEvChart={onEVChartClick}
          isEvChartData={isEvChartData}
          endDate={endDate}
          isSessionDetails={isSessionDetails}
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
  }, [
    isLoading,
    graphDataSet,
    isTournament,
    isBB,
    type,
    isEmptyData,
    isExpanded,
    sessionCount,
    handsCount,
    isHands,
    getXTitle,
    chartComponentWidth,
    isEvChartData,
    isEvChart,
    shouldShowHandsLabel,
    dateRange,
    average
  ])
  return <>{ChartComponent}</>
}
