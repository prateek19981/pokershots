import React, { JSX, useRef, forwardRef, useImperativeHandle, Ref, useState } from 'react'
import { View, Text } from 'react-native'
import { SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { styles } from './preflop-range-modal.styles'
import { FilterButtonsNew } from '@poker-shots/components'
import { Api } from '@poker-shots/services'
import {
  PREFLOP_ACTIONS_ENUM,
  PREFLOP_RANGE_MODAL_FILTERS_KEY,
  PREFLOP_RANGE_MODAL_FILTERS_TITLE,
  PreflopActionsComponentProps,
  PreflopModalRef,
  PreflopRangeData,
  PreflopActionSubText
} from './preflop-range-modal.props'

const PREFLOP_RANGE_MODAL_FILTERS = [
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.ALL, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.ALL, enabled: true, order: 1 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.BB, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.BB, enabled: true, order: 2 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.SB, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.SB, enabled: true, order: 3 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.UTG, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.UTG, enabled: true, order: 4 },
  { title: PREFLOP_RANGE_MODAL_FILTERS_TITLE.UTG_PLUS, key: PREFLOP_RANGE_MODAL_FILTERS_KEY.UTG_PLUS, enabled: true, order: 5 }
]

const PreflopActionsComponent = (props: PreflopActionsComponentProps): JSX.Element => {
  const { headingText, preflopActionData } = props

  const preflopActions = [
    { key: PREFLOP_ACTIONS_ENUM.RAISE, value: preflopActionData?.raise },
    { key: PREFLOP_ACTIONS_ENUM.CALL, value: preflopActionData?.call },
    { key: PREFLOP_ACTIONS_ENUM.CHECK, value: preflopActionData?.check },
    { key: PREFLOP_ACTIONS_ENUM.FOLD, value: preflopActionData?.fold },
    { key: PREFLOP_ACTIONS_ENUM.THREE_BET, value: preflopActionData?.threeBet }
  ]

  return (
    <View style={styles.PreflopActionsContainer}>
      <Text style={styles.PreflopActionsHeading}>{headingText}</Text>
      <View style={styles.PreflopActionsItemContainer}>
        {preflopActions.map((item, index) => {
          return (
            <View key={index} style={styles.PreflopActionItem}>
              <View>
                <Text style={styles.PreflopActionItemValue}>{item?.value || 0}</Text>
                <Text style={styles.PreflopActionItemKey}>{item?.key}</Text>
              </View>
              {index !== preflopActions.length - 1 && <View style={styles.PreflopActionItemLineBreak} />}
            </View>
          )
        })}
      </View>
      <View style={styles.PreflopActionSubTextContainer}>
        <Text style={[styles.PreflopActionSubText]}>{`${PreflopActionSubText?.subText1 || 'You were dealt'}`}</Text>
        <Text style={[styles.PreflopActionSubText, styles.PreflopActionSubTextBold]}>{`${preflopActionData?.cardCount || 0} `}</Text>
        <Text style={[styles.PreflopActionSubText]}>{`${PreflopActionSubText?.subText2 || 'times and won '}`}</Text>
        <Text style={[styles.PreflopActionSubText, styles.PreflopActionSubTextBold]}>{`${preflopActionData?.wonCount || 0}(${preflopActionData?.timesWonPerc || 0}%) `}</Text>
        <Text style={[styles.PreflopActionSubText]}>{`${PreflopActionSubText?.subText3 || 'time'}`}</Text>
      </View>
    </View>
  )
}

export const PreflopRangeModal = forwardRef((_, ref: Ref<PreflopModalRef>) => {
  const [preflopRangeData, setPreflopRangeData] = useState<PreflopRangeData>(null)
  const modalRef = useRef<SwipeModalRef>(null)

  const fetchPreflopModalData = async (firstCard: string, secondCard: string, cardType: string) => {
    const payload = {
      user_id: 4045271,
      first_card: firstCard,
      second_card: secondCard,
      card_type: cardType
    }
    const res = await Api.getPreflopModalData(payload)
    return res
  }

  const hide = (): void => {
    modalRef.current?.hide()
  }

  const show = async (firstCard: string, secondCard: string, cardType: string): Promise<void> => {
    try {
      setPreflopRangeData({ firstCard, secondCard, cardType })
      const data = await fetchPreflopModalData(firstCard, secondCard, cardType)
      const { userCards, top10PlayersCards } = data?.msg ?? {}
      setPreflopRangeData((prevState) => ({ ...prevState, userCards, top10PlayersCards }))
    } catch (e) {
      console.log('preflopRangeModal show: e', e)
    }
    modalRef.current?.show()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      tag={'PreflopRangeModal'}
      ref={modalRef}
      isVisible={false}
      showHeader={false}
      slideDirection={'bottom'}
      onBackdropPress={hide}
      containerStyle={styles.ModalContainer}
    >
      <View style={styles.HeaderContainer}>
        <Text style={styles.HeaderText}>{`${preflopRangeData?.firstCard}-${preflopRangeData?.secondCard}`}</Text>
      </View>
      <View style={styles.Container}>
        <View style={styles.FilterContainer}>
          <FilterButtonsNew filters={PREFLOP_RANGE_MODAL_FILTERS} filterDetails={[]} applyFilter={() => {}} />
        </View>
        <PreflopActionsComponent headingText={'My preflop actions:'} preflopActionData={preflopRangeData?.userCards} />
        <View style={styles.LineBreak} />
        <PreflopActionsComponent
          headingText={'Preflop actions of top 10 players:'}
          preflopActionData={preflopRangeData?.top10PlayersCards}
        />
      </View>
    </SwipeModal>
  )
})
