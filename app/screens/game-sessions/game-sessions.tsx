import React from 'react'
import { View, ScrollView } from 'react-native'
import { styles } from './game-sessions.style'
import { ScreenHeader } from 'app/components/screen-header'
import { FilterButtonsNew } from 'app/components/filter-button-new'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { defaultFilterDetails, FilterStore, IFilterDetails } from '../preflop-range'
import { HomeDetailCard } from 'app/components/DetailCard'
import { CustomLineChart } from 'app/components/custom-line-chart'
import { EvChartsScreen } from '../EVChartsScreen'
import { ProfitLossHeader } from './chart-header/chart-header'

interface GameSession {
  id: string
  title: string
  status: string
}

const FILTERS = [
  { title: 'Today', key: 'today', enabled: true, order: 1 },
  { title: 'Yesterday', key: 'yesterday', enabled: true, order: 2 },
  { title: 'Current Week', key: 'current_week', enabled: true, order: 3 },
  { title: 'Last Week', key: 'last_week', enabled: true, order: 4 }
]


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

const INFO_SUPMMARY = [
  {
    title: 'Sessions Played',
    value: '443',
    backgroundColor: '#CBCAFF'
  },
  {
    title: 'Top Hand',
    value: '',
    chipContent: '+23K',
    isTopHand: true,
    backgroundColor: '#ADE9B0'
  },
  {
    title: 'Hands Played',
    value: '3.5K+',
    backgroundColor: '#FAF0D0'
  },
  {
    title: 'Win Rate',
    value: '-38.5BB',
    backgroundColor: '#FFCBD1'
  }
]

const dataset1 = [
  {
    data: [100, -300, 500, -1000, 600, -100, 800, -500, 900, -600, 200, -200, 300, 100],
    color: (opacity = 1) => `rgba(0, 0, 255, ${opacity})`, // Blue Line
    strokeWidth: 1,
  },
  {
    data: [0, 100, -200, -300, -400, 100, -100, 150, -250, -300, 50, 200, 30, 200],
    color: (opacity = 1) => `rgba(255, 0, 0, ${opacity})`, // Red Line
    strokeWidth: 1,
  },
];
const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14']



export const GameSessions: React.FC = () => {
  const { filterDetails, applyFilter } = useFilterStore()

  return (
    <View>
      <ScreenHeader title={'Cash Game Sessions'} />
      <ScrollView>
        <View style={styles.FilterContainer}>
          <FilterButtonsNew filters={FILTERS} filterDetails={filterDetails} showViewAll={false} applyFilter={applyFilter} />
        </View>
        <View style={{ flex: 1 }}>
          <HomeDetailCard
            showFullCard={false}
            infoBoxes={INFO_SUPMMARY}
          />
        </View>
        <ProfitLossHeader />
        <CustomLineChart datasets={dataset1} labels={labels} withShadow={true} />
        <EvChartsScreen />
      </ScrollView>
    </View>
  )
}
