import React, { FC } from 'react'
import { Text, View, ScrollView } from 'react-native'
import { FilterButtonsNew, ScreenHeader } from '../../components'
import { styles } from './preflop-range.styles'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { PreflopRangeChart } from './components/preflop-range-chart'
import { FilterStore, FILTERS, IFilterDetails, defaultFilterDetails } from './preflop-range.props'

const useFilterStore = create<FilterStore>()(
  immer((set) => ({
    filterDetails: defaultFilterDetails,
    applyFilter: (filter: Partial<IFilterDetails>) =>
      set((state) => {
        state.filterDetails = {
          filterShowAll: false,
          filterTop: false,
          filterMid: false,
          filterBottom: false,
          ...filter
        }
      })
  }))
)

export const PreflopRange: FC = () => {
  const { filterDetails, applyFilter } = useFilterStore()

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Preflop Range'} />
      <View style={styles.FilterContainer}>
        <FilterButtonsNew filters={FILTERS} filterDetails={filterDetails} showViewAll={false} applyFilter={applyFilter} />
      </View>
      <View style={styles.TagTextContainer}>
        <Text style={styles.TagText}>{'Preflop Ranges for Cash Games'}</Text>
      </View>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.PreflopGridContainer} overScrollMode={'always'}>
        <PreflopRangeChart filterDetails={filterDetails} />
      </ScrollView>
    </View>
  )
}
