import React, { useRef, useCallback, useState, useEffect } from 'react'
import { Text, View, ScrollView } from 'react-native'
import { CustomTouchableOpacity, FilterButtonsNew, ScreenHeader } from '../../components'
import { styles } from './preflop-range.styles'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { PreflopRangeChart, PreflopRangeModal, PreflopModalRef } from './components'
import { FilterStore, FILTERS, IFilterDetails, defaultFilterDetails } from './preflop-range.props'
import WebHeader from '../../components/web-header'
import { getIsWeb } from '@poker-shots/utils'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { SVGS } from '@poker-shots/assets'
import { PreflopGuideModal } from './components/preflop-guide-modal'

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
  const [isModalVisible, setIsModalVisible] = useState(false)
  const preflopModal = useRef<PreflopModalRef>(null)
  const { filterDetails, applyFilter } = useFilterStore()
  const [showGuide, setShowGuide] = useState(false)

  const onItemPress = useCallback((firstCard: string, secondCard: string, cardType: string, position: string) => {
    window?.updateIsInSidebarBackdrop?.(true)
    preflopModal.current?.show(firstCard, secondCard, cardType, position)
    setIsModalVisible(true)
    createGAEvent(GA_EVENT_NAMES.BUTTON_CLICKED, {
      buttonValue: `${firstCard}${secondCard}${cardType ? cardType : ''}`,
      screenName: GA_SCREEN_NAMES.PREFLOP_RANGE
    })
  }, [])

  const onModalHide = useCallback(() => {
    window?.updateIsInSidebarBackdrop?.(false)
    setIsModalVisible(false) // Update state when modal is hidden
  }, [])

  useEffect(() => {
    window?.updateIsInSidebarBackdrop?.(showGuide)
  }, [showGuide])

  return (
    <View style={styles.Container}>
      {getIsWeb() ? <WebHeader title={'Preflop Hand Guide'} /> : <ScreenHeader title={'Preflop Hand Guide'} />}
      <View style={styles.FilterContainer}>
        <FilterButtonsNew
          applyFilter={applyFilter}
          filterDetails={filterDetails}
          filterName={GA_FILTER_NAME.PREFLOP_RANGE}
          filters={FILTERS}
          screenName={GA_SCREEN_NAMES.PREFLOP_RANGE}
          showViewAll={false}
        />
      </View>
      <View style={styles.TagTextContainer}>
        <Text style={styles.TagText}>{'Preflop Ranges for Cash Games'}</Text>
        <CustomTouchableOpacity onPress={() => setShowGuide(true)}>
          <SVGS.GuideIcon />
        </CustomTouchableOpacity>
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
      <PreflopGuideModal showGuide={showGuide} setShowGuide={setShowGuide} />
    </View>
  )
}
