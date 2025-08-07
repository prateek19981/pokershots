import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { styles } from './hand-info-header.module.styles'
import { OverlapCardHolder } from '../overlap-card-holder'
import {
  BOOKMARK_UNTAGGED_ICON,
  BOOKMARKED_ICON,
  CARD_DIMENSIONS,
  HAND_HISTORY_HIT_SLOP,
  SESSION_LISTING_PLAY_ICON,
  TOURNAMENT,
  ZOOMPOKER
} from '../hand-listing-item/hand-listing.constants'
import { VerticalItemInfo } from '../vertical-item-info'
import ProfitLossIconComponent from '../hand-listing-item/profit-loss-icon-component/profit-loss-icon-component'
import { Api, convertNumberToCommasKLC } from '@poker-shots/services'
import { colors } from '@poker-shots/theme'
import { CustomImage } from '../custom-image'
import { GAME_TYPE_LIST, GAME_TYPE_VS_IMAGE } from '../session-listing-card/session-listing-card.constants'
import { extractNumericValue } from '../hand-listing-card/hand-listing-card.helper'
import { getImage } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { HandInfoHeaderProps } from './hand-info-header.props'
import { useQuery } from '@tanstack/react-query'
import { getCurrentTimeStamp } from '../../utils/common'
import { getPlayerCards } from '@poker-shots/utils'

export const HandInfoHeader = React.memo((props: HandInfoHeaderProps) => {
  const { handData, selectedGameType, onBookmarkClick, isTagBookmarked, isRivalHand = false, isTournament = false, isTagChanged } = props

  const {
    playerCards,
    tableCards,
    doubleBoardCards,
    tableRitCards,
    tableRit2Cards,
    winLoss,
    profit_loss_bb,
    hand_features = [],
    startDateTime,
    isHandTagged,
    handId,
    sessionId,
    winnerArray,
    totalPots,
    total_pot_bb: totalPotBb
  } = handData || {}

  const [fetchingReplayerData, setFetchingReplayerData] = useState<boolean>(false)
  const [requestTimestamp, setRequestTimestamp] = useState<number>(0)
  const [replayerData, setReplayerData] = useState<any>({})

  const fetchHandReplayerData = async () => {
    const result = await Api.getReplayerInfo({
      hand_id: handId,
      game_type: selectedGameType === TOURNAMENT ? TOURNAMENT : ZOOMPOKER,
      session_id: sessionId
    })

    const { msg } = result || {}

    setReplayerData(msg)
    return result
  }

  const { data: handReplayerData, error: errorInHandReplayerData } = useQuery({
    queryKey: [`replayer-${handId}-${sessionId}-${requestTimestamp}`],
    queryFn: fetchHandReplayerData,
    enabled: fetchingReplayerData
  })

  const onHandPlayPressed = useCallback(() => {
    setFetchingReplayerData(true)
    setRequestTimestamp(getCurrentTimeStamp())
  }, [])

  useEffect(() => {
    if (Object.keys(replayerData || {}).length) {
      window.parent?.postMessage({
        type: 'OPEN_EXT_WINDOW',
        eventName: 'OPEN_HAND_REPLAYER',
        eventParams: {
          handData: replayerData
        }
      })
      setFetchingReplayerData(false)
      setReplayerData({})
    }
  }, [replayerData])

  useEffect(() => {
    if (errorInHandReplayerData) {
      setFetchingReplayerData(false)
      setReplayerData({})
    }
  }, [errorInHandReplayerData])

  const playerCardsToShow = getPlayerCards({playerCards, winnerArray, isRivalHand})
  const updatedWinLoss = extractNumericValue(winLoss)
  const isWinning = updatedWinLoss > 0
  const isWinningAmountZero = updatedWinLoss === 0
  const isBookmarked = isTagChanged ? isTagBookmarked : isHandTagged
  const tagMarkedIcon = isBookmarked ? BOOKMARKED_ICON : BOOKMARK_UNTAGGED_ICON
  const profitInfo = isRivalHand ? `${totalPots}` : `${convertNumberToCommasKLC(winLoss, true)}`
  const profitLossBb = isRivalHand ? `(${totalPotBb}BB)` : `${profit_loss_bb}BB`
  const profitColor = isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redD5
  const profitLabelStyle = isWinningAmountZero ? styles.ZeroLabel : isWinning ? styles.ProfitLabel : styles.LossLabel

  const renderProfitLossIcon = useCallback(
    () => <ProfitLossIconComponent isWinningAmountZero={isWinningAmountZero} isWinning={isWinning} />,
    [isWinningAmountZero, isWinning]
  )
  const renderPotIcon = useCallback(() => <CustomImage source={getImage('grouped_coins')} style={styles.GroupedCoins} />, [])

  const renderPlayerCardsSection = useCallback(() => (
    <View style={[styles.CardsView, styles.handDataItem]}>
      <View style={{
        height: CARD_DIMENSIONS.cardHeight,
        width: playerCardsToShow.length * CARD_DIMENSIONS.cardWidth || 100,
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <OverlapCardHolder
          cards={[playerCardsToShow]}
          cardHeight={CARD_DIMENSIONS.cardHeight}
          cardWidth={CARD_DIMENSIONS.cardWidth}
          frontCardType="classic"
          backCardType="classic"
        />
      </View>
    </View>
  ), [playerCardsToShow])

  const renderTableCardsSection = useCallback(() => {
    const hasDoubleBoard = doubleBoardCards.length || tableRitCards.length || tableRit2Cards?.length

    return (
      <View
        style={[
          styles.CardsView,
          styles.handDataItem,
          hasDoubleBoard && styles.DoubleCardsView
        ]}
      >
        <View style={styles.tableCardsContainer}>
          <OverlapCardHolder
            cards={[tableCards, doubleBoardCards.length ? doubleBoardCards : tableRitCards, tableRit2Cards]}
            cardHeight={CARD_DIMENSIONS.cardHeight}
            cardWidth={CARD_DIMENSIONS.cardWidth}
            isBoardCard
            isDoubleBoard={doubleBoardCards.length > 0}
            frontCardType="classic"
            backCardType="classic"
          />
        </View>
      </View>
    )
  }, [tableCards, doubleBoardCards, tableRitCards, tableRit2Cards])

  const renderProfitLossSection = useCallback(() => {
    const profitLossInfo = isRivalHand
      ? {
        icon: renderPotIcon(),
        information: profitInfo,
        label: profitLossBb,
        primaryColor: colors.palette.black00,
        secondaryColor: colors.palette.black00
      }
      : {
        icon: renderProfitLossIcon(),
        information: profitInfo,
        label: profitLossBb,
        primaryColor: profitColor,
        labelStyle: profitLabelStyle
      }
    return <View style={styles.handDataItem}><VerticalItemInfo {...profitLossInfo} /></View>
  }, [
    isRivalHand,
    renderProfitLossIcon,
    profitInfo,
    profitLossBb,
    profitColor,
    profitLabelStyle,
    renderPotIcon
  ])

  const renderGameTypeIcon = useCallback((type: string) => {
    const isEnabled = hand_features.includes(type)
    const imageKey = isEnabled ? type : type + '_disabled'
    return <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[imageKey])} style={styles.gameTypeIcon} />
  }, [hand_features])

  const renderGameTypeSection = useCallback(() => (
    <View style={styles.handDataItem}>
      <View style={styles.GameTypeContainer}>
        {GAME_TYPE_LIST.map(renderGameTypeIcon)}
      </View>
    </View>
  ), [renderGameTypeIcon])

  const renderDateSection = useCallback(() => (
    <View style={styles.handDataItem}>
      <Text style={styles.Date}>{startDateTime}</Text>
    </View>
  ), [startDateTime])

  const renderActionButtonsSection = useCallback(() => (
    <View style={styles.ActionButtons}>
      <CustomTouchableOpacity hitSlop={HAND_HISTORY_HIT_SLOP} style={styles.HandPlayButton} onPress={onHandPlayPressed}>
        {fetchingReplayerData
          ? (
            <ActivityIndicator size={'small'} />
          )
          : (
            <CustomImage source={getImage(SESSION_LISTING_PLAY_ICON)} resizeMode="contain" style={styles.ReplayButtonIcon} />
          )}
      </CustomTouchableOpacity>
      <CustomTouchableOpacity onPress={onBookmarkClick}>
        <CustomImage source={getImage(tagMarkedIcon)} style={styles.IconStyle} />
      </CustomTouchableOpacity>
    </View>
  ), [fetchingReplayerData, onHandPlayPressed, onBookmarkClick, tagMarkedIcon])

  return (
    <View style={styles.container}>
      {renderPlayerCardsSection()}
      {renderTableCardsSection()}
      {renderProfitLossSection()}
      {!isTournament && renderGameTypeSection()}
      {renderDateSection()}
      {renderActionButtonsSection()}
    </View>
  )
})
