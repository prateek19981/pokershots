import React, { useCallback } from 'react'
import { ActivityIndicator, ScrollView, View } from 'react-native'
import { styles } from './performance-analysis.styles'
import { useQueries } from '@tanstack/react-query'
import { Api } from '@poker-shots/services'
import { ChartSection, useChartsFilterStore } from './chart-section'
import { DEVICE_COMPARISON, DURATION_FILTER_VALUES, OPPONENTS_CHART_SECTION, SESSION_LENGTH, TIME_OF_DAY } from './performance-analysis.constants'
import { colors } from '../../theme'

export const PerformanceAnalysis = () => {
  const { filterDetails, dropdownFilter } = useChartsFilterStore()

  const getTimeDuration = useCallback(
    (chartName: string) => {
      if (dropdownFilter[chartName]['day']) return DURATION_FILTER_VALUES['day']
      if (dropdownFilter[chartName]['month']) return DURATION_FILTER_VALUES['month']
      if (dropdownFilter[chartName]['six_months']) return DURATION_FILTER_VALUES['six_months']
      return DURATION_FILTER_VALUES['year']
    },
    [dropdownFilter]
  )

  const getPerformanceBySession = async () => {
    const result = await Api.getPerformanceBySession({ user_id: 4045271, period: getTimeDuration('sessionLength') })
    return result
  }

  const getPerformanceByDevice = async () => {
    const result = await Api.getPerformanceByDevice({
      user_id: 4045271,
      filter: 'winning_hands',
      period: getTimeDuration('deviceComparison')
    })
    return result
  }

  const getPerformanceByTime = async () => {
    const result = await Api.getPerformanceByTime({ user_id: 4045271, period: getTimeDuration('timeOfDay') })
    return result
  }

  const getPerformanceByNumOfOpponents = async () => {
    const result = await Api.getPerformanceByNumOfOpponents({ user_id: 4045271, period: getTimeDuration('numOfOpponents') })
    return result
  }

  const results = useQueries({
    queries: [
      {
        queryKey: [`device`, getTimeDuration('deviceComparison'), filterDetails['deviceComparison']], // Include the filter duration
        queryFn: getPerformanceByDevice
      },
      {
        queryKey: [`numOfOpponents`, getTimeDuration('numOfOpponents')], // Filter duration for Opponents
        queryFn: getPerformanceByNumOfOpponents
      },
      {
        queryKey: [`timeOfDay`, getTimeDuration('timeOfDay')], // Filter duration for Time of Day
        queryFn: getPerformanceByTime
      },
      {
        queryKey: [`sessionLength`, getTimeDuration('sessionLength')], // Filter duration for Session Length
        queryFn: getPerformanceBySession
      }
    ]
  })

  const [deviceStats, numOfOpponentsStats, timeOfDayStats, sessionLengthStats] = results || []
  const { data: deviceData, isLoading: loadingDeviceData, error: errorInDeviceData } = deviceStats || {}
  const { data: sessionData, isLoading: loadingSessionData, error: errorInSessionData } = sessionLengthStats || {}
  const { data: durationStats, isLoading: loadingDurationStats, error: errorInDurationStats } = timeOfDayStats || {}
  const { data: numOfOpponentStats, isLoading: loadingNumOfOpponentStats, error: errorInNumOfOpponentStats } = numOfOpponentsStats || {}

  if (loadingDeviceData && loadingSessionData && loadingDurationStats && loadingNumOfOpponentStats) {
    return (
      <View style={styles.LoaderContainer}>
        <ActivityIndicator size={'large'} color={colors.palette.blue67} />
      </View>
    )
  }

  return (
    <ScrollView style={styles.Container}>
      <ChartSection
        data={{
          ...OPPONENTS_CHART_SECTION,
          datasets: numOfOpponentStats?.msg?.datasets || {},
          labels: numOfOpponentStats?.msg?.labels,
          chartDesc: numOfOpponentStats?.msg?.chartMessage
        }}
        isLoading={loadingNumOfOpponentStats}
        chartName={'numOfOpponents'}
      />
      <ChartSection
        data={{
          ...TIME_OF_DAY,
          datasets: durationStats?.msg?.datasets || {},
          labels: durationStats?.msg?.labels,
          chartDesc: durationStats?.msg?.chartMessage
        }}
        isLoading={loadingDurationStats}
        chartName={'timeOfDay'}
      />
      <ChartSection
        data={{
          ...SESSION_LENGTH,
          datasets: sessionData?.msg?.datasets || {},
          labels: sessionData?.msg?.labels,
          chartDesc: sessionData?.msg?.chartMessage
        }}
        isLoading={loadingSessionData}
        chartName={'sessionLength'}
      />
      <ChartSection
        data={{
          ...DEVICE_COMPARISON,
          datasets: deviceData?.msg?.datasets || [],
          labels: ['10', '20', '30', '40'],
          chartDesc: deviceData?.msg?.chartMessage
        }}
        horizontalChart={true}
        isLoading={loadingDeviceData}
        chartName={'deviceComparison'}
      />
    </ScrollView>
  )
}
