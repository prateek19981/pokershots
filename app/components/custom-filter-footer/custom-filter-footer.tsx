import React, { useMemo, useRef, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import moment from 'moment'
import { palette } from '@poker-shots/theme'
import { create } from 'zustand'
import { defaultFilterDetails, FilterStore, IFilterDetails } from '@poker-shots/screens'
import { immer } from 'zustand/middleware/immer'
import { useDateRangeStore } from '../custom-date-picker'
import { styles } from './custom-filter-footer.styles'
import { SVGS } from '@poker-shots/assets'
import Icon from '@expo/vector-icons/EvilIcons'
import { Icons } from '@baazi-games/rn-icomoon'
import { FilterBottomSheet } from '../filter-bottomsheet/filter-bottomsheet'
import BottomSheet from '@gorhom/bottom-sheet'
import { duration, multiFilter } from './custom-filter-footer.constants'

export const FilterFooter = () => {
  const { startDate, endDate, type } = useDateRangeStore()
  const useFilterStore = create<FilterStore>()(
    immer((set) => ({
      filterDetails: defaultFilterDetails,
      applyFilter: (filter: Partial<IFilterDetails>) =>
        set((state) => {
          state.filterDetails = {
            today: false,
            yesterday: false,
            weekly: false,
            last_week: false,
            custom: false,
            ...filter
          }
        })
    }))
  )
  const [activeSheet, setActiveSheet] = useState<null | 'filter' | 'duration'>(null)

  const dateRangeText = useMemo(() => {
    if (startDate && endDate) {
      if (startDate.isSame(endDate, 'day')) {
        return startDate.format('MMM DD, YYYY')
      }
      return `${startDate.format('MMM DD')} - ${endDate.format('MMM DD, YYYY')}`
    } else if (startDate) {
      return startDate.format('MMM DD, YYYY')
    }
    return 'Today'
  }, [startDate, endDate])

  const handleFilterPress = () => {
    setActiveSheet('filter')
  }

  const handleDateRangePress = () => {
    setActiveSheet('duration')
  }

  return (
    <View style={styles.footerContainer}>
      <View style={styles.dateIconContainer}>
        <SVGS.CalenderIcon width={18} height={18} fill={palette.blue04} />
      </View>
      <TouchableOpacity style={styles.dateRangeButton} onPress={handleDateRangePress} activeOpacity={0.7}>
        <View style={styles.dateTextContainer}>
          <Text style={styles.durationLabel}>Duration</Text>
          <View style={styles.dateRangeContainer}>
            <Text style={styles.dateRangeText}>{dateRangeText}</Text>
            <Icon name="chevron-down" size={18} color={palette.blue04} />
          </View>
        </View>
      </TouchableOpacity>

      {/* Filter Button */}
      <TouchableOpacity style={styles.filterButton} onPress={handleFilterPress} activeOpacity={0.7}>
        <Ionicons name="options-outline" size={18} color={palette.white} style={styles.filterIcon} />
        <Text style={styles.filterText}>Filter</Text>
      </TouchableOpacity>
      <FilterBottomSheet
        groups={activeSheet === 'duration' ? duration : multiFilter}
        onApply={(filters) => console.log('APPLY FILTERS', filters)}
        layout={activeSheet === 'duration' ? 'simple' : 'panel'}
        setActiveSheet={setActiveSheet}
        activeSheet={activeSheet}
      />
    </View>
  )
}
