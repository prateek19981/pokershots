import React, { memo, useCallback } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { styles } from './chart-section.styles'
import Feather from '@expo/vector-icons/Feather'
import { colors } from '../../../theme/colors'
import { CustomBarChart, LegendConfigInterface } from '../../custom-bar-chart'
import { CustomFastText, CustomHorizontalBarChart, DropdownButton, FilterButtonsNew, Tooltip } from '../..'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { DURATION_DROPDOWN_OPTIONS, FILTERS, filterTitle } from '../performance-analysis.constants'
import { CustomTouchableOpacity } from '@poker-shots/components'
import { SVGS } from '@poker-shots/assets'
import { SECTIONS_VS_INFO } from '../../../constants/info.constants'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../../utils/ga-events'
import { getIsWeb } from '@poker-shots/utils'

export interface ChartSectionProps {
  data: DataProps
  horizontalChart?: boolean
  chartName: string
  isLoading?: boolean
  shouldShowReorderButton?: boolean
  handleReorderModalShow?: () => void
  toolTipContainerStyle?: any
}

export interface DataProps {
  title: string
  subText?: string
  chartTitle?: string
  chartDesc?: any
  datasets: any
  customChartConfig?: any
  labels: string[]
  legendConfig?: LegendConfigInterface[]
  chartDescBackground?: string
  average?: number
}

export interface IFilterDetails {
  [key: string]: { hand_winning_percentage: boolean; session_winning_percentage: boolean; winrate: boolean }
}

export interface IDropdownFilterDetails {
  [key: string]: { day: boolean; month: boolean; year: boolean; six_months: boolean }
}

export interface ChartsFilterStore {
  dropdownFilter: IDropdownFilterDetails
  applyDropdownFilter: (chartName: string, filter: Partial<IDropdownFilterDetails>) => void
  filterDetails: IFilterDetails
  applyFilter: (chartName: string, filter: Partial<IFilterDetails>) => void
}

export const defaultFilterValues = {
  hand_winning_percentage: true,
  session_winning_percentage: false,
  winrate: false
}

export const defaultDropDownFilterValue = {
  day: false,
  month: false,
  six_months: true,
  year: false
}

export const defaultDropdownFilters = {
  numOfOpponents: defaultDropDownFilterValue,
  timeOfDay: defaultDropDownFilterValue,
  sessionLength: defaultDropDownFilterValue,
  deviceComparison: defaultDropDownFilterValue
}

export const defaultFilterDetails = {
  numOfOpponents: defaultFilterValues,
  timeOfDay: defaultFilterValues,
  sessionLength: defaultFilterValues,
  deviceComparison: defaultFilterValues
}

export const useChartsFilterStore = create<ChartsFilterStore>()(
  immer((set) => ({
    dropdownFilter: defaultDropdownFilters,
    applyDropdownFilter: (chartName: string, filter: Partial<IDropdownFilterDetails>) =>
      set((state) => {
        // Iterate through the keys in the incoming filter object
        if (state.dropdownFilter[chartName]) {
          // Reset all values to false for the specified category
          Object.keys(state.dropdownFilter[chartName]).forEach((key) => {
            state.dropdownFilter[chartName][key] = false
          })

          // Set the specific filter values to true
          Object.assign(state.dropdownFilter[chartName], filter)
        }
      }),
    filterDetails: defaultFilterDetails,
    applyFilter: (chartName: string, filter: Partial<typeof defaultFilterValues>) =>
      set((state) => {
        if (state.filterDetails[chartName]) {
          // Reset all values to false for the specified category
          Object.keys(state.filterDetails[chartName]).forEach((key) => {
            state.filterDetails[chartName][key] = false
          })

          // Set the specific filter values to true
          Object.assign(state.filterDetails[chartName], filter)
        }
      })
  }))
)

export const ChartSection = memo((props: ChartSectionProps) => {
  const {
    data,
    horizontalChart = false,
    isLoading = true,
    chartName,
    shouldShowReorderButton,
    handleReorderModalShow,
    toolTipContainerStyle
  } = props
  const { filterDetails, applyFilter, dropdownFilter, applyDropdownFilter } = useChartsFilterStore()
  const averageWinningHands = data?.datasets.average?.avg_hands_won
  const averageSessionPercentage = data?.datasets.average?.avg_session_winning_percentage
  const averageWinRate = data?.datasets.average?.avg_win_rate
  const averageSessionPercentageOpponents = data?.datasets?.avg_session_winning_percentage
  const averageWinRateOpponents = data?.datasets?.avg_win_rate
  const {
    title = 'Statistics',
    subText = '',
    chartTitle = '',
    chartDesc = '',
    datasets = {},
    labels = [],
    legendConfig,
    customChartConfig = {},
    chartDescBackground
  } = data || {}

  const getChartDataByFilter = useCallback(() => {
    const winRate = 'winrate'
    const sessionWinning = 'session_winning_percentage'
    const handWinning = 'hand_winning_percentage'

    if (filterDetails[chartName].winrate)
      return { datasets: [{ data: datasets?.[winRate] || [] }], chartDesc: chartDesc[winRate], chartTitle: filterTitle[winRate] }
    if (filterDetails[chartName].session_winning_percentage)
      return {
        datasets: [{ data: datasets?.[sessionWinning] || [] }],
        chartDesc: chartDesc[sessionWinning],
        chartTitle: filterTitle[sessionWinning]
      }
    return {
      datasets: [{ data: datasets?.hand_winning_percentage || [] }],
      chartDesc: chartDesc[handWinning],
      chartTitle: filterTitle[handWinning]
    }
  }, [filterDetails[chartName], datasets])

  const getDisplayTitle = useCallback(() => {
    if (dropdownFilter[chartName].day) return '1 Day'
    if (dropdownFilter[chartName].month) return '1 Month'
    return '6 Months'
  }, [dropdownFilter[chartName]])
  const isOpponentChart = () => chartName === 'numOfOpponents'

  const handleDropdownFilterChange = (filter) => {
    applyDropdownFilter(chartName, filter)
    createGAEvent(GA_EVENT_NAMES.BUTTON_CLICKED, {
      cardName: chartName,
      filterName: GA_FILTER_NAME.PERIOD,
      filterValue: filter,
      screenName: GA_SCREEN_NAMES.PERFORMANCE_ANALYSIS
    })
  }

  const handleFilterChange = (filter) => {
    applyFilter(chartName, filter)
  }

  const getFilteredAverage = () => {
    const averageObj = {
      session_winning_percentage: isOpponentChart() ? averageSessionPercentageOpponents : averageSessionPercentage,
      hand_winning_percentage: isOpponentChart() ? averageSessionPercentageOpponents : averageWinningHands,
      winrate: isOpponentChart() ? averageWinRateOpponents : averageWinRate
    }
    let filter = ''
    for (const key in filterDetails[chartName]) {
      if (filterDetails[chartName][key]) {
        filter = key
      }
    }
    return averageObj[filter]
  }
  const renderToolTip = () => (
    <View style={styles.ToolTipContentContainer}>
      <CustomFastText style={styles.ToolTipContent}>{SECTIONS_VS_INFO[chartName]}</CustomFastText>
    </View>
  )

  const { datasets: filteredDatasets, chartDesc: filteredChartDesc, chartTitle: filteredChartTitle } = getChartDataByFilter()

  const isWinRateFilterSelected = filterDetails.numOfOpponents.winrate

  return (
    <View style={styles.Container}>
      <View style={styles.Section}>
        <View style={styles.HeadingContainer}>
          <View style={styles.Row}>
            <Text style={styles.Title}>{title}</Text>
            <Tooltip
              skipAndroidStatusBar={true}
              containerStyle={[styles.DropDownContainer, toolTipContainerStyle]}
              backgroundColor={colors.palette.white}
              pointerColor={colors.palette.white}
              overlayColor={colors.palette.transparent}
              popover={renderToolTip()}
              closeOnlyOnBackdropPress={true}
              width={160}
              onOpen={() => {
                createGAEvent(GA_EVENT_NAMES.TOOLTIP_CLICKED, {
                  cardName: chartName,
                  screenName: GA_SCREEN_NAMES.PERFORMANCE_ANALYSIS
                })
              }}
            >
              <Feather name="info" size={14} color={colors.palette.grey147} style={styles.InfoIcon} />
            </Tooltip>
          </View>
          {shouldShowReorderButton && (
            <CustomTouchableOpacity key={'reorderButton'} onPress={handleReorderModalShow}>
              <View style={styles.ReorderContainer}>
                <SVGS.ReorderIcon />
                <Text style={styles.ReorderText}>Reorder</Text>
              </View>
            </CustomTouchableOpacity>
          )}
        </View>
        <View style={styles.DropDownButtonContainer}>
          <DropdownButton
            index={1}
            displayTitle={getDisplayTitle()}
            dropDownData={DURATION_DROPDOWN_OPTIONS}
            icon={''}
            filterDetails={dropdownFilter[chartName]}
            applyFilter={handleDropdownFilterChange}
            customDropDownStyles={getIsWeb() ? { position: 'relative', top: 33, right: 5, width: 202 } : { height: '100%' }}
            CustomButtonStyle={styles.CustomMarginRight}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ContentContainer}>
            <View style={styles.FilterContainer}>
              <FilterButtonsNew
                filters={FILTERS}
                filterDetails={filterDetails[chartName]}
                showViewAll={false}
                applyFilter={handleFilterChange}
                screenName={GA_SCREEN_NAMES.PERFORMANCE_ANALYSIS}
                filterName={title}
                isChartSection={true}
              />
            </View>
          </ScrollView>
        </View>
        <View style={styles.ChartContainer}>
          {chartTitle ? <Text style={styles.ChartTitle}>{filteredChartTitle}</Text> : null}
          {horizontalChart ? (
            <CustomHorizontalBarChart
              datasets={datasets}
              labels={labels}
              customChartConfig={customChartConfig}
              showLegends
              legendConfig={legendConfig}
              isLoadingChart={isLoading}
            />
          ) : (
            <CustomBarChart
              datasets={filteredDatasets}
              labels={labels}
              customChartConfig={customChartConfig}
              showLegends
              legendConfig={legendConfig}
              isLoadingChart={isLoading}
              average={getFilteredAverage()}
              chartName={chartName}
              isWinRateFilterSelected={isWinRateFilterSelected}
            />
          )}
          {filteredChartDesc || (horizontalChart && chartDesc) ? (
            <View
              style={[styles.FooterContainer, { backgroundColor: chartDescBackground ? chartDescBackground : colors.palette.orange678 }]}
            >
              <Text style={styles.FooterText}>{horizontalChart ? chartDesc : filteredChartDesc}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  )
})
