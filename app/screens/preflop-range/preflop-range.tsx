import React, { useRef, useCallback, useState, useEffect } from 'react'
import { View, ScrollView } from 'react-native'
import { FilterButtonsNew, ScreenHeader } from '../../components'
import { styles } from './preflop-range.styles'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { PreflopRangeChart, PreflopRangeModal, PreflopModalRef } from './components'
import { FilterStore, FILTERS, IFilterDetails, defaultFilterDetails } from './preflop-range.props'
import WebHeader from '../../components/web-header'
import { getIsWeb } from '@poker-shots/utils'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'
import PreflopImageCarousel from '../../components/preflop-image-carousel/preflop-image-carousel'
import { PreflopWebBanner } from '../../components/preflop-web-banner'
import { PreflopComparisionCard } from '../../components/preflop-comparision-card'
import { Api, AppConfig } from '@poker-shots/services'
import { getHeadingText, getPreflopPayload } from './preflop-range.utils'
import { PREFLOP_HEADER_TITLE } from './preflop-range.constants'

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
  const [comparisonData, setComparisonData] = useState<any>(null)
  const preflopModal = useRef<PreflopModalRef>(null)
  const { filterDetails, applyFilter } = useFilterStore()

  const isWeb = getIsWeb()
  const showCarousel = filterDetails.filterShowAll

  const fetchPreflopModalData = useCallback(async () => {
    const payload = getPreflopPayload(filterDetails)
    const res = await Api.getPreflopModalData(payload)
    const { msg } = res
    setComparisonData(msg)
  }, [filterDetails])

  useEffect(() => {
    if (showCarousel) return
    fetchPreflopModalData()
  }, [showCarousel, fetchPreflopModalData])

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

  const renderImageBanner = useCallback(() => {
    if (!isWeb) {
      return <PreflopImageCarousel />
    }
    return <PreflopWebBanner />
  }, [])

  const moreDetailsClick = useCallback(() => {
    const headingTxt = getHeadingText(filterDetails)
    const payload = getPreflopPayload(filterDetails)
    const { first_card, second_card, card_type } = payload || {}
    preflopModal.current?.show(first_card, second_card, card_type, 'ALL', headingTxt)
  }, [filterDetails])

  const renderComparisionCard = useCallback(() => <PreflopComparisionCard comparisonData={comparisonData} onMoreDetailsClick={moreDetailsClick} />, [comparisonData, moreDetailsClick])

  return (
    <View style={styles.Container}>
      {isWeb ? <WebHeader title={PREFLOP_HEADER_TITLE} /> : <ScreenHeader title={PREFLOP_HEADER_TITLE} />}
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
      {showCarousel && renderImageBanner()}
      {!showCarousel && renderComparisionCard()}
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
