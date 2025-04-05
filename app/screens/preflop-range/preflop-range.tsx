import React, { useRef, useCallback, useState, useEffect } from 'react'
import { Text, View, ScrollView } from 'react-native'
import { FilterButtonsNew, ScreenHeader } from '../../components'
import { styles } from './preflop-range.styles'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { PreflopRangeChart, PreflopRangeModal, PreflopModalRef } from './components'
import { FilterStore, FILTERS, IFilterDetails, defaultFilterDetails } from './preflop-range.props'
import WebHeader from '../../components/web-header'
import { getIsWeb } from '@poker-shots/utils'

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

export const PreflopRange = () => {
  const [isModalVisible, setIsModalVisible] = React.useState(false)
  const preflopModal = useRef<PreflopModalRef>(null)
  const { filterDetails, applyFilter } = useFilterStore()

  const onItemPress = useCallback((firstCard: string, secondCard: string, cardType: string, position: string) => {
    window?.updateIsInSidebarBackdrop?.(true)
    preflopModal.current?.show(firstCard, secondCard, cardType, position)
    setIsModalVisible(true)
  }, [])

  const onModalHide = useCallback(() => {
    window?.updateIsInSidebarBackdrop?.(false)
    setIsModalVisible(false) // Update state when modal is hidden
  }, [])

  return (
    <View style={styles.Container}>
      {getIsWeb() ? <WebHeader title={'Preflop Range'}/> : <ScreenHeader title={'Preflop Range'} />}
      <View style={styles.FilterContainer}>
        <FilterButtonsNew filters={FILTERS} filterDetails={filterDetails} showViewAll={false} applyFilter={applyFilter} />
      </View>
      <View style={styles.TagTextContainer}>
        <Text style={styles.TagText}>{'Preflop Ranges for Cash Games'}</Text>
      </View>
      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        style={styles.PreflopGridContainer}
        contentContainerStyle={styles.PaddingRight}
        overScrollMode={'always'}
      >
        <PreflopRangeChart isModalVisible={isModalVisible} filterDetails={filterDetails} onItemPress={onItemPress} />
      </ScrollView>
      <PreflopRangeModal ref={preflopModal} onHide={onModalHide} />
    </View>
  )
}
