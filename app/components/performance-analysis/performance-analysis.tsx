import React, { useCallback, useEffect, useState, useRef } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { styles } from './performance-analysis.styles'
import { useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { ChartSection, useChartsFilterStore } from './chart-section'
import AsyncStorage from '@react-native-async-storage/async-storage'
import {
  DEVICE_COMPARISON,
  DURATION_FILTER_VALUES,
  OPPONENTS_CHART_SECTION,
  SESSION_LENGTH,
  TIME_OF_DAY,
  FILTERS_VS_KEYS,
  CHARTS_VS_TOOLTIP_STYLES_MOBILE
} from './performance-analysis.constants'
import { colors } from '../../theme/colors'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { CustomFlashList } from '@poker-shots/components'
import { ReorderModal } from './../reorder-modal'
import { getIsWeb } from '../../utils/common'

const STORAGE_KEY = 'graphOrder'

interface ChartsDataInterface {
  key: string
  data: any
  isLoading: boolean
  chartName: string
  horizontalChart?: boolean
}

export const PerformanceAnalysis = () => {
  const { filterDetails, dropdownFilter } = useChartsFilterStore()
  const [data, setData] = useState<ChartsDataInterface[]>([])
  const [hasStoredOrder, setHasStoredOrder] = useState(false)
  const [viewableItems, setViewableItems] = useState<string[]>([])
  const reorderModalRef = useRef(null)
  const isWeb = getIsWeb()

  const fetchGraphOrderData = async () => {
    try {
      return (await AsyncStorage.getItem(STORAGE_KEY)) || ''
    } catch (error) {
      console.error('Error fetching graph order:', error)
      return ''
    }
  }

  const setVisibleItems = useCallback((data) => {
    const visibleKeys = data?.viewableItems?.length > 0 ? data?.viewableItems?.map((item) => item.key) : []
    setViewableItems(visibleKeys)
  }, [])

  const getTimeDuration = useCallback(
    (chartName: string) => {
      if (dropdownFilter[chartName].day) return DURATION_FILTER_VALUES.day
      if (dropdownFilter[chartName].month) return DURATION_FILTER_VALUES.month
      return DURATION_FILTER_VALUES.six_months
    },
    [dropdownFilter]
  )

  const getPerformanceBySession = async () => {
    const result = await Api.getPerformanceBySession({
      user_id: AppConfig.userId,
      period: getTimeDuration('sessionLength')
    })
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
    const result = await Api.getPerformanceByTime({
      user_id: AppConfig.userId,
      period: getTimeDuration('timeOfDay')
    })
    return result
  }

  const getPerformanceByNumOfOpponents = async () => {
    const result = await Api.getPerformanceByNumOfOpponents({
      user_id: AppConfig.userId,
      period: getTimeDuration('numOfOpponents')
    })
    return result
  }

  const numOfOpponentsStats = useQuery({
    queryKey: ['numOfOpponents', getTimeDuration('numOfOpponents')],
    queryFn: getPerformanceByNumOfOpponents,
    enabled: viewableItems?.includes('numOfOpponents')
  })

  const timeOfDayStats = useQuery({
    queryKey: ['timeOfDay', getTimeDuration('timeOfDay')],
    queryFn: getPerformanceByTime,
    enabled: viewableItems?.includes('timeOfDay')
  })

  const sessionLengthStats = useQuery({
    queryKey: ['sessionLength', getTimeDuration('sessionLength')],
    queryFn: getPerformanceBySession,
    enabled: viewableItems?.includes('sessionLength')
  })

  const deviceStats = useQuery({
    queryKey: ['device', getTimeDuration('deviceComparison'), filterDetails.deviceComparison],
    queryFn: getPerformanceByDevice,
    enabled: viewableItems?.includes('deviceComparison')
  })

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
          chartDesc: deviceData?.msg?.chartMessage,
          average: deviceData?.msg?.average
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
    const loadStoredOrder = async () => {
      try {
        const storedOrder = await AsyncStorage.getItem(STORAGE_KEY)
        if (storedOrder) {
          setData(JSON.parse(storedOrder))
          setHasStoredOrder(true)
        }
      } catch (error) {
        console.error('Error fetching graph order:', error)
      }
    }
    loadStoredOrder()
  }, [])

  useEffect(() => {
    const chartsData = getChartsData()
    if (hasStoredOrder && data.length > 0) {
      const updatedData = data.map((storedItem) => {
        const freshData = chartsData.find((chart) => chart.key === storedItem.key)
        return freshData ? { ...storedItem, data: freshData.data, isLoading: freshData.isLoading } : storedItem
      })
      setData(updatedData)
    } else {
      setData(chartsData)
    }
  }, [
    loadingDeviceData,
    loadingSessionData,
    loadingDurationStats,
    loadingNumOfOpponentStats,
    numOfOpponentStats,
    durationStats,
    sessionData,
    deviceData,
    hasStoredOrder,
    getChartsData
  ])

  if (loadingDeviceData && loadingSessionData && loadingDurationStats && loadingNumOfOpponentStats) {
    return (
      <View style={styles.LoaderContainer}>
        <ActivityIndicator size={'large'} color={colors.palette.blue67} />
      </View>
    )
  }

  const handleReorderModalShow = () => {
    reorderModalRef.current?.show()
  }

  const handleApplyReorder = async (reorderedData) => {
    try {
      console.log('Saving reordered data:', reorderedData)
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(reorderedData))
      setData(reorderedData)
      setHasStoredOrder(true)
    } catch (error) {
      console.error('Error saving graph order:', error)
    }
  }

  const renderItem = ({ item, index }) => {
    const shouldShowReorderButton = index === 0 && !isWeb
    return (
      <ChartSection
        data={item.data || {}}
        isLoading={item.isLoading || false}
        chartName={item.chartName || item.key}
        horizontalChart={item.horizontalChart || false}
        shouldShowReorderButton={shouldShowReorderButton}
        handleReorderModalShow={handleReorderModalShow}
        toolTipContainerStyle={CHARTS_VS_TOOLTIP_STYLES_MOBILE[item?.chartName]}
      />
    )
  }

  return (
    <GestureHandlerRootView style={styles.MainContainer}>
      <CustomFlashList
        data={data}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        contentContainerStyle={styles.ContentContainer}
        onViewableItemsChanged={setVisibleItems}
      />
      <ReorderModal ref={reorderModalRef} chartsList={data} handleApplyReorder={handleApplyReorder} />
    </GestureHandlerRootView>
  )
}
