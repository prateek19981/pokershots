import moment, { Moment } from 'moment';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import DateRangePicker from 'react-native-daterange-picker';
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';

interface IDateRangeDetails {
  startDate: Moment | null;
  endDate: Moment | null;
  displayedDate: Moment;
  isOpen: boolean;
  applyFilter: (filter: Partial<IDateRangeDetails>) => void
  openDateSelector: () => void
  closeDateSelector: () => void
  resetDate: () => void
}

export const useDateRangeStore = create<IDateRangeDetails>()(
  immer((set) => ({
    startDate: null,
    endDate: null,
    displayedDate: moment(),
    isOpen: false,
    applyFilter: (payload) =>
      set((state) => {
        if (payload.startDate) {
          state.startDate = payload.startDate;
        }
        if (payload.endDate) {
          state.endDate = payload.endDate;
        }
        if (payload.displayedDate) {
          state.displayedDate = payload.displayedDate
        }
      }),
    openDateSelector: () => {
      set((state) => {
        state.isOpen = true
        state.startDate = null
        state.endDate = null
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
      })
    }
  }))
)


export const DateRangeSelector = () => {
  const { startDate, endDate, isOpen, closeDateSelector, displayedDate, applyFilter } = useDateRangeStore()

  const onDateChange = (range) => {
    applyFilter(range)
  }

  return (
    <View style={styles.datePickerContainer}>
      <DateRangePicker
        onChange={onDateChange}
        endDate={endDate}
        startDate={startDate}
        displayedDate={displayedDate}
        range={true}
        open={isOpen}
        onBackdropPress={closeDateSelector}
      >
      </DateRangePicker>
    </View>
  );
};

const styles = StyleSheet.create({
  datePickerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', position: 'absolute', zIndex: 999999 }
})