import { PlayerData, PokerShotSummaryResponse } from '@poker-shots/types'
import moment from 'moment'
import { useEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useDateRangeStore } from '@poker-shots/components'
import { Api, AppConfig } from '@poker-shots/services'
import { TournamentData, TournamentOverviewResponse } from './cash-section-props'
import { PREFERRED_GAME_TYPE } from '../constants'

type FilterState = {
  filterType: keyof typeof ToggleConstants
  startDate: string
  endDate: string
}

type UseFilterResult = {
  filters: FilterState
  setFilterType: (filterType: keyof typeof ToggleConstants) => void
  toggleDateSelector: (isReset: boolean) => void
  toggleLastDateReset: () => void
  updateFilters: (newFilters: Partial<FilterState>) => void
  playerData: PlayerData | undefined
  tournamentSummaryData: TournamentData | undefined
  isLoading: boolean
  isError: boolean
  refetch: () => void
  isTournamentLoading: boolean
  tournamentApiCalled: boolean
}

export const ToggleConstants = {
  today: 'today',
  yesterday: 'yesterday',
  weekly: 'weekly',
  monthly: 'monthly',
  last_week: 'last_week',
  last_month: 'last_month',
  custom: 'custom'
} as const

export interface FilterProps {
  defaultSelection?: keyof typeof ToggleConstants
  defaultStartDate?: string
  defaultEndDate?: string
  type?: 'CASH' | 'TOUR'
}

function getDateRange(filters) {
  let startDate: string
  let endDate: string

  switch (filters.filterType) {
    case ToggleConstants.custom:
      startDate = filters.startDate
      endDate = filters.endDate
      break

    case ToggleConstants.today:
      startDate = moment().startOf('day').format('YYYY-MM-DD')
      endDate = moment().format('YYYY-MM-DD')
      break

    case ToggleConstants.yesterday:
      startDate = moment().subtract(1, 'day').startOf('day').format('YYYY-MM-DD')
      endDate = moment().subtract(1, 'day').endOf('day').format('YYYY-MM-DD')
      break

    case ToggleConstants.weekly:
      startDate = moment().startOf('isoWeek').format('YYYY-MM-DD')
      endDate = moment().format('YYYY-MM-DD')
      break

    case ToggleConstants.last_week:
      startDate = moment().subtract(1, 'week').startOf('isoWeek').format('YYYY-MM-DD')
      endDate = moment().subtract(1, 'week').endOf('isoWeek').format('YYYY-MM-DD')
      break

    case ToggleConstants.monthly:
      startDate = moment().startOf('month').format('YYYY-MM-DD')
      endDate = moment().format('YYYY-MM-DD')
      break

    case ToggleConstants.last_month:
      startDate = moment().subtract(1, 'month').startOf('month').format('YYYY-MM-DD')
      endDate = moment().subtract(1, 'month').endOf('month').format('YYYY-MM-DD')
      break

    default:
      startDate = filters.startDate
      endDate = filters.endDate
      break
  }
  return { startDate, endDate }
}

export const usePokerShotSummaryFilter = ({
  defaultSelection = ToggleConstants.weekly,
  defaultStartDate = '',
  defaultEndDate = '',
  type = 'CASH'
}: FilterProps = {}): UseFilterResult => {
  const [filters, setFilters] = useState<FilterState>({
    filterType: defaultSelection,
    startDate: defaultStartDate,
    endDate: defaultEndDate
  })

  const {
    startDate: datePickerStartDate,
    type: typeSelected,
    endDate: datePickerEndDate,
    openDateSelector,
    isOpen,
    resetDate
  } = useDateRangeStore()

  const toggleDateSelector = (isReset = false) => {
    if (isReset || (filters.filterType == ToggleConstants.custom && filters.startDate && filters.endDate)) {
      const { startDate, endDate } = getDateRange({ filterType: ToggleConstants.weekly })
      setFilters({
        filterType: ToggleConstants.weekly,
        startDate,
        endDate
      })
      resetDate()
    } else {
      openDateSelector(type)
    }
  }

  const toggleLastDateReset = () => {
    const { startDate, endDate } = getDateRange({ filterType: ToggleConstants.last_week })
    setFilters({
      filterType: ToggleConstants.last_week,
      startDate,
      endDate
    })
  }

  const setFilterType = (filterType: keyof typeof ToggleConstants) => {
    const { startDate, endDate } = getDateRange({ filterType, startDate: defaultStartDate, endDate: defaultEndDate })
    setFilters((filters) => ({ ...filters, filterType, startDate, endDate }))
  }

  const updateFilters = (newFilters: Partial<FilterState>) => {
    setFilters((filters) => ({ ...filters, ...newFilters }))
  }

  const fetchPokerShotSummary = async (): Promise<PokerShotSummaryResponse> => {
    const { startDate, endDate } = getDateRange(filters)
    const result = await Api.getPokerShotSummary({
      startDate,
      endDate,
      userId: AppConfig.userId
    })
    return result?.msg as PokerShotSummaryResponse
  }

  const fetchPokerShotsTournamentSummary = async (): Promise<TournamentOverviewResponse> => {
    const { startDate, endDate } = getDateRange(filters)
    const payload = {
      start_date: startDate,
      end_date: endDate,
      user_id: AppConfig.userId
    }
    const result = await Api.getTournamentOverview(payload)
    return result?.msg as TournamentOverviewResponse
  }

  const {
    data: tournamentSummaryData,
    refetch,
    isLoading: isTournamentLoading,
    isFetched: isTournamentFetched
  } = useQuery<TournamentOverviewResponse>({
    queryKey: [`poker-shot-tournament-summary-${filters.startDate}-${filters.endDate}-${filters.filterType}`],
    queryFn: fetchPokerShotsTournamentSummary,
    enabled: type === PREFERRED_GAME_TYPE.TOURNAMENT && !!(filters.startDate && filters.endDate)
  })

  const { data, isLoading, isError } = useQuery<PokerShotSummaryResponse>({
    queryKey: [`poker-shot-summary-${filters.startDate}-${filters.endDate}-${filters.filterType}`],
    queryFn: fetchPokerShotSummary,
    enabled: type === PREFERRED_GAME_TYPE.CASH && !!(filters.startDate && filters.endDate)
  })

  useEffect(() => {
    if (!isOpen && datePickerStartDate && datePickerEndDate && typeSelected == type) {
      setFilters({
        filterType: ToggleConstants.custom,
        startDate: datePickerStartDate?.format('YYYY-MM-DD') || '',
        endDate: datePickerEndDate?.format('YYYY-MM-DD') || ''
      })
    }
  }, [datePickerStartDate, datePickerEndDate, isOpen, typeSelected])

  useEffect(() => {
    const { startDate, endDate } = getDateRange({ filterType: defaultSelection, startDate: defaultStartDate, endDate: defaultEndDate })
    if (startDate && endDate) {
      setFilters({
        filterType: defaultSelection,
        startDate,
        endDate
      })
    }
  }, [defaultSelection])

  return {
    filters,
    setFilterType,
    toggleDateSelector,
    updateFilters,
    playerData: data?.[0],
    tournamentSummaryData: tournamentSummaryData?.[0],
    isLoading,
    isError,
    refetch,
    toggleLastDateReset,
    isTournamentLoading,
    tournamentApiCalled: isTournamentFetched
  }
}
