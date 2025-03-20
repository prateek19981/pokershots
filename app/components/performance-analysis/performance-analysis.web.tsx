import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, View, ScrollView } from 'react-native'
import { useQueries } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { ChartSection, useChartsFilterStore } from './chart-section'
import {
  DEVICE_COMPARISON,
  DURATION_FILTER_VALUES,
  OPPONENTS_CHART_SECTION,
  SESSION_LENGTH,
  TIME_OF_DAY,
  FILTERS_VS_KEYS
} from './performance-analysis.constants'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { colors } from '../../theme/colors'
import {webStyles} from './performance-analysis.module.styles'

interface ChartsDataInterface {
  key: string
  data: any
  isLoading: boolean
  chartName: string
  horizontalChart?: boolean
}

// Reusable Chart Card component
const ChartCard = ({ chartData }) => {
  if (!chartData) return null

  return (
    <View style={webStyles.chartCard}>
      <ChartSection
        data={chartData.data || {}}
        isLoading={chartData.isLoading || false}
        chartName={chartData.chartName || chartData.key}
        horizontalChart={chartData.horizontalChart || false}
      />
    </View>
  )
}

// Reusable Chart Grid component using map instead of for loop
const ChartGrid = ({ chartsData }) => {
  // Convert the data array into pairs for rows
  const chartPairs = chartsData.reduce((result, item, index, array) => {
    if (index % 2 === 0) {
      result.push(array.slice(index, index + 2))
    }
    return result
  }, [])

  return (
    <View style={webStyles.chartsGrid}>
      {chartPairs.map((pair, rowIndex) => (
        <View key={`row-${rowIndex}`} style={webStyles.row}>
          {pair.map((chartData) => (
            <ChartCard
              key={chartData.key}
              chartData={chartData}
            />
          ))}
        </View>
      ))}
    </View>
  )
}

export const PerformanceAnalysis = () => {
  const { filterDetails, dropdownFilter } = useChartsFilterStore()
  const [data, setData] = useState<ChartsDataInterface[]>([])

  const getTimeDuration = useCallback(
    (chartName: string) => {
      if (dropdownFilter[chartName].day) return DURATION_FILTER_VALUES.day
      if (dropdownFilter[chartName].month) return DURATION_FILTER_VALUES.month
      if (dropdownFilter[chartName].six_months) return DURATION_FILTER_VALUES.six_months
      return DURATION_FILTER_VALUES.year
    },
    [dropdownFilter]
  )

  const getPerformanceBySession = async () => {
    const result = await Api.getPerformanceBySession({ user_id: AppConfig.userId, period: getTimeDuration('sessionLength') })
    return result
  }

  const getPerformanceByDevice = async () => {
    const keyValuePairs = Object.keys(filterDetails.deviceComparison).filter((key) => {
      if (filterDetails.deviceComparison[key]) return key
    })
    const result = await Api.getPerformanceByDevice({
      user_id: AppConfig.userId,
      filter: FILTERS_VS_KEYS[keyValuePairs[0]],
      period: getTimeDuration('deviceComparison')
    })
    return result
  }

  const getPerformanceByTime = async () => {
    const result = await Api.getPerformanceByTime({ user_id: AppConfig.userId, period: getTimeDuration('timeOfDay') })
    return result
  }

  const getPerformanceByNumOfOpponents = async () => {
    const result = await Api.getPerformanceByNumOfOpponents({ user_id: AppConfig.userId, period: getTimeDuration('numOfOpponents') })
    return result
  }

  const results = useQueries({
    queries: [
      {
        queryKey: ['device', getTimeDuration('deviceComparison'), filterDetails.deviceComparison],
        queryFn: getPerformanceByDevice
      },
      {
        queryKey: ['numOfOpponents', getTimeDuration('numOfOpponents')],
        queryFn: getPerformanceByNumOfOpponents
      },
      {
        queryKey: ['timeOfDay', getTimeDuration('timeOfDay')],
        queryFn: getPerformanceByTime
      },
      {
        queryKey: ['sessionLength', getTimeDuration('sessionLength')],
        queryFn: getPerformanceBySession
      }
    ]
  })

  const [deviceStats, numOfOpponentsStats, timeOfDayStats, sessionLengthStats] = results || []
  const { data: deviceData, isLoading: loadingDeviceData, error: errorInDeviceData } = deviceStats || {}
  const { data: sessionData, isLoading: loadingSessionData, error: errorInSessionData } = sessionLengthStats || {}
  const { data: durationStats, isLoading: loadingDurationStats, error: errorInDurationStats } = timeOfDayStats || {}
  const { data: numOfOpponentStats, isLoading: loadingNumOfOpponentStats, error: errorInNumOfOpponentStats } = numOfOpponentsStats || {}

  const getChartsData = useCallback(
    () => [
      {
        key: 'numOfOpponents',
        data: {
          ...OPPONENTS_CHART_SECTION,
          datasets: numOfOpponentStats?.msg?.datasets || {},
          labels: numOfOpponentStats?.msg?.labels,
          chartDesc: numOfOpponentStats?.msg?.chartMessage
        },
        isLoading: loadingNumOfOpponentStats && !errorInNumOfOpponentStats,
        chartName: 'numOfOpponents'
      },
      {
        key: 'timeOfDay',
        data: {
          ...TIME_OF_DAY,
          datasets: durationStats?.msg?.datasets || {},
          labels: durationStats?.msg?.labels,
          chartDesc: durationStats?.msg?.chartMessage
        },
        isLoading: loadingDurationStats && !errorInDurationStats,
        chartName: 'timeOfDay'
      },
      {
        key: 'sessionLength',
        data: {
          ...SESSION_LENGTH,
          datasets: sessionData?.msg?.datasets || {},
          labels: sessionData?.msg?.labels,
          chartDesc: sessionData?.msg?.chartMessage
        },
        isLoading: loadingSessionData && !errorInSessionData,
        chartName: 'sessionLength'
      },
      {
        key: 'deviceComparison',
        data: {
          ...DEVICE_COMPARISON,
          datasets: deviceData?.msg?.datasets || {},
          labels: deviceData?.msg?.labels || [],
          chartDesc: deviceData?.msg?.chartMessage
        },
        horizontalChart: true,
        isLoading: loadingDeviceData && !errorInDeviceData,
        chartName: 'deviceComparison'
      }
    ],
    [
      numOfOpponentStats,
      durationStats,
      sessionData,
      deviceData,
      errorInNumOfOpponentStats,
      errorInDurationStats,
      errorInSessionData,
      errorInDeviceData,
      loadingNumOfOpponentStats,
      loadingDurationStats,
      loadingSessionData,
      loadingDeviceData
    ]
  )

  useEffect(() => {
    if (!(loadingDeviceData && loadingSessionData && loadingDurationStats && loadingNumOfOpponentStats)) {
      setData(getChartsData())
    }
  }, [
    loadingDeviceData,
    loadingSessionData,
    loadingDurationStats,
    loadingNumOfOpponentStats,
    numOfOpponentStats,
    durationStats,
    sessionData,
    deviceData
  ])

  if (loadingDeviceData && loadingSessionData && loadingDurationStats && loadingNumOfOpponentStats) {
    return (
      <View style={webStyles.LoaderContainer}>
        <ActivityIndicator size={'large'} color={colors.palette.blue67} />
      </View>
    )
  }

  // Reusable web layout component
  const renderWebLayout = () => (
    <View style={webStyles.container}>
      <ChartGrid chartsData={data} />
    </View>
  )

  return (
    <GestureHandlerRootView style={webStyles.MainContainer}>
      <ScrollView contentContainerStyle={webStyles.scrollViewContent}>
        {renderWebLayout()}
      </ScrollView>
    </GestureHandlerRootView>
  )
}