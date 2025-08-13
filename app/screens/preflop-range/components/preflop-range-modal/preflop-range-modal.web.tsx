import React, { JSX, useRef, forwardRef, useImperativeHandle, Ref, useState, useEffect } from 'react'
import { View, Text } from 'react-native'
import { styles } from './preflop-range-modal.styles'
import { FilterButtonsNew } from '@poker-shots/components'
import { Api, AppConfig } from '@poker-shots/services'
import {
  PREFLOP_ACTIONS_ENUM,
  PreflopActionsComponentProps,
  PreflopModalRef,
  PreflopRangeData,
  PreflopActionSubText,
  PREFLOP_RANGE_MODAL_FILTERS,
  PreflopAction,
  PreFlopFilterStore,
  IPreFlopFilterDetails,
  defaultPreFlopFilterDetails
} from './preflop-range-modal.props'
import { immer } from 'zustand/middleware/immer'
import { create } from 'zustand'
import { ScrollView } from 'react-native-gesture-handler'
import WebModal from '../../../../components/web-modal'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { GA_SCREEN_NAMES, GA_FILTER_NAME } from '../../../../utils/ga-events'
const useFilterStore = create<PreFlopFilterStore>()(
  immer((set) => ({
    filterDetails: defaultPreFlopFilterDetails,
    applyFilter: (filter: Partial<IPreFlopFilterDetails>) =>
      set((state) => {
        state.filterDetails = {
          ALL: false,
          BB: false,
          BTN: false,
          SB: false,
          UTG: false,
          CO: false,
          UTG1: false,
          ...filter
        }
      })
  }))
)
const getDefaultPosition = () =>
  Object.entries(defaultPreFlopFilterDetails)
    .filter(([key, value]) => value)
    .map(([key, value]) => key)
    .join(', ')
const PreflopActionsComponent = (props: PreflopActionsComponentProps): JSX.Element => {
  const { headingText, preflopActionData } = props
  const preflopActions: PreflopAction[] = [
    { key: PREFLOP_ACTIONS_ENUM.RAISE, value: preflopActionData?.raise },
    { key: PREFLOP_ACTIONS_ENUM.CALL, value: preflopActionData?.call },
    { key: PREFLOP_ACTIONS_ENUM.CHECK, value: preflopActionData?.check },
    { key: PREFLOP_ACTIONS_ENUM.FOLD, value: preflopActionData?.fold },
    { key: PREFLOP_ACTIONS_ENUM.THREE_BET, value: preflopActionData?.threeBet }
  ]
  return (
    <View style={styles.PreflopActionsContainerWeb}>
      <Text style={styles.PreflopActionsHeading}>{headingText}</Text>
      <View style={styles.PreflopActionsItemContainer}>
        {preflopActions.map((item: PreflopAction, index: number) => (
          <View key={index} style={styles.PreflopActionItem}>
            <View>
              <Text style={styles.PreflopActionItemValue}>{`${item?.value || 0}%`}</Text>
              <Text style={styles.PreflopActionItemKey}>{item?.key}</Text>
            </View>
            {index !== preflopActions.length - 1 && <View style={styles.PreflopActionItemLineBreak} />}
          </View>
        ))}
      </View>
      <View style={[styles.PreflopActionSubTextContainer, styles.PreflopActionSubTextContainerWeb]}>
        <Text style={styles.PreflopActionSubText}>{`${PreflopActionSubText?.subText1 || 'You were dealt'}`}</Text>
        <Text style={[styles.PreflopActionSubText, styles.PreflopActionSubTextBold]}>{`${preflopActionData?.cardCount || 0} `}</Text>
        <Text style={styles.PreflopActionSubText}>{`${PreflopActionSubText?.subText2 || 'times and won '}`}</Text>
        <Text style={[styles.PreflopActionSubText, styles.PreflopActionSubTextBold]}>{`${preflopActionData?.wonCount || 0}(${
          preflopActionData?.timesWonPerc || 0
        }%) `}</Text>
        <Text style={styles.PreflopActionSubText}>{`${PreflopActionSubText?.subText3 || 'time'}`}</Text>
      </View>
    </View>
  )
}
export const PreflopRangeModal = forwardRef(( { onHide }: { onHide?: () => void }, ref: Ref<PreflopModalRef>) => {
  const [isVisible, setIsVisible] = useState(false)
  const [preflopRangeData, setPreflopRangeData] = useState<PreflopRangeData>(null)
  const modalRef = useRef<SwipeModalRef>(null)
  const { filterDetails, applyFilter } = useFilterStore()
  useEffect(() => {
    if (!isVisible) return
    const selectedFilter: any = Object.entries(filterDetails).filter(([key, value]) => value === true) // Filter key-value pairs where value is true
    !!preflopRangeData && show(preflopRangeData.firstCard, preflopRangeData.secondCard, preflopRangeData.cardType, selectedFilter[0][0])
  }, [filterDetails])
  const fetchPreflopModalData = async (firstCard: string, secondCard: string, cardType: string, position: string) => {
    const payload = {
      user_id: AppConfig.userId,
      first_card: firstCard,
      second_card: secondCard,
      card_type: cardType,
      position: position ?? getDefaultPosition(),
      filter: 'TOP_20'
    }
    const res = await Api.getPreflopModalData(payload)
    return res
  }

  const modalTitle = preflopRangeData?.headingText || `${preflopRangeData?.firstCard}-${preflopRangeData?.secondCard}${preflopRangeData?.cardType ? `-${preflopRangeData.cardType}` : ''}`

  const hide = (): void => {
    modalRef.current?.hide()
    setIsVisible(false) // Update visibility state
    setTimeout(() => {
      applyFilter(defaultPreFlopFilterDetails) // Reset filters AFTER modal is closed
    }, 0)
    onHide?.()
  }
  const show = async (firstCard: string, secondCard: string, cardType: string, position: string, headingTxt?: string): Promise<void> => {
    try {
      setPreflopRangeData((prevState) => ({ ...prevState, firstCard, secondCard, cardType, position, headingText: headingTxt }))
      const data = await fetchPreflopModalData(firstCard, secondCard, cardType, position)
      const { userCards, top10PlayersCards } = data?.msg ?? {}
      setPreflopRangeData((prevState) => ({ ...prevState, userCards, top10PlayersCards }))
      setIsVisible(true)
    } catch (e) {
      console.log('preflopRangeModal show: e', e)
    }
    modalRef.current?.show()
  }
  useImperativeHandle(ref, () => ({ show, hide, isVisible }))
  return (
    <WebModal
      title={modalTitle}
      isOpen={isVisible}
      onClose={hide}
      customModalOverlay={styles.CustomModalOverlay}
      customModlaContainer={styles.CustomModlaContainer}
      headerStyles={styles.customheaderWebStyles}
      headerTitleStyles={styles.customHeaderTitleStyles}
      isPreflop={true}
    >
      <View style={styles.ContainerWeb}>
        <ScrollView style={styles.FilterContainer} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.Padding}>
          <View style={styles.WebFilterContainer}>
            <FilterButtonsNew
              applyFilter={applyFilter}
              customTitleStyle={styles.TitleStyle}
              filterDetails={filterDetails}
              filterName={GA_FILTER_NAME.PREFLOP_RANGE_MODAL}
              filters={PREFLOP_RANGE_MODAL_FILTERS}
              screenName={GA_SCREEN_NAMES.PREFLOP_RANGE}
            />
          </View>
        </ScrollView>
        <PreflopActionsComponent headingText={'My preflop actions:'} preflopActionData={preflopRangeData?.userCards} />
        <View style={styles.LineBreak} />
        <PreflopActionsComponent
          headingText={'Preflop actions of top 10 players:'}
          preflopActionData={preflopRangeData?.top10PlayersCards}
        />
      </View>
    </WebModal>
  )
})