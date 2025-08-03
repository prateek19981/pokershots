import moment, { Moment } from 'moment'
import React, { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'
import DateRangePicker from 'react-native-daterange-picker'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { colors } from '../../theme/colors'
import { WritableDraft } from 'immer'
import { useFilterSortingStore } from '../../store/filter-sorting-store'

interface IDateRangeDetails {
  startDate: Moment | null
  endDate: Moment | null
  displayedDate: Moment
  isOpen: boolean
  type: 'CASH' | 'TOUR' | ''
  applyFilter: (filter: Partial<IDateRangeDetails>) => void
  openDateSelector: (type: 'CASH' | 'TOUR' | '') => void
  closeDateSelector: () => void
  resetDate: () => void
}

export const getDateLimits = () => {
  const currentDate = new Date() // Get the current date (today)
  // Set minimum date to October 1st, 2024
  const minDate = new Date('2024-10-01')
  return { currentDate, minDate }
}
// Helper function to check if date range exceeds 90 days
const isDateRangeValid = (startDate: Moment | null, endDate: Moment | null): boolean => {
  if (!startDate || !endDate) return true
  const daysDifference = endDate.diff(startDate, 'days')
  return daysDifference <= 90
}

export const useDateRangeStore = create<IDateRangeDetails>()(
  immer((set, get) => ({
    startDate: null,
    endDate: null,
    displayedDate: moment(),
    isOpen: false,
    type: '',
    applyFilter: (payload) =>
      set((state) => {
        let newStartDate = state.startDate
        let newEndDate = state.endDate

        if (payload.startDate) {
          newStartDate = payload.startDate
        }
        if (payload.endDate) {
          newEndDate = payload.endDate
        }

        // Validate the date range
        if (newStartDate && newEndDate && !isDateRangeValid(newStartDate, newEndDate)) {
          // Reset dates if range exceeds 90 days
          state.startDate = null
          state.endDate = null
          console.warn('Date range cannot exceed 90 days. Resetting date filter.')
          return
        }

        // Apply the filter if validation passes
        if (payload.startDate) {
          state.startDate = payload.startDate
        }
        if (payload.endDate) {
          state.endDate = payload.endDate
        }
        if (payload.displayedDate) {
          state.displayedDate = payload.displayedDate
        }
      }),
    openDateSelector: (type) => {
      set((state) => {
        state.isOpen = true
        state.startDate = null
        state.endDate = null
        state.type = type
      })
    },
    closeDateSelector: () => {
      set((state) => {
        state.isOpen = false
      })
    },
    resetDate: () => {
      set((state) => {
        state.startDate = null
        state.endDate = null
        state.displayedDate = moment()
      })
    },
    setStartDateAndRemoveEndDate: (startDate: WritableDraft<moment.Moment> | null) => {
      set((state) => {
        state.startDate = startDate
        state.endDate = null
      })
    }
  }))
)

export const DateRangeSelector = () => {
  const { startDate, setStartDateAndRemoveEndDate, endDate, isOpen, closeDateSelector, displayedDate, applyFilter, resetDate } =
    useDateRangeStore()

  const onDateChange = (range: Partial<IDateRangeDetails>) => {
    if (startDate && endDate && range.startDate) {
      setStartDateAndRemoveEndDate(range.startDate)
    } else {
      applyFilter(range)
    }
  }

  const onOverlayPress = () => {
    closeDateSelector()
    resetDate()
  }

  return (
    <View style={styles.DatePickerContainer}>
      <DateRangePicker
        onChange={onDateChange}
        endDate={endDate}
        startDate={startDate}
        displayedDate={displayedDate}
        range={true}
        open={isOpen}
        maxDate={getDateLimits().currentDate}
        minDate={getDateLimits().minDate}
        onBackdropPress={closeDateSelector}
        onOverlayPress={onOverlayPress}
        buttonStyle={styles.ButtonStyle}
        buttonTextStyle={styles.ButtonTextStyle}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  DatePickerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    zIndex: 999999
  },

  ButtonStyle: {
    backgroundColor: colors.palette.blue04,
    width: '88%',
    borderRadius: 8,
    borderWidth: 0,
    marginLeft: 0,
    height: 48
  },

  ButtonTextStyle: {
    color: colors.palette.white,
    fontSize: 16
  }
})
