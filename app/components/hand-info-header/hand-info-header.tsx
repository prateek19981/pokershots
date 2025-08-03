import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { styles } from './hand-info-header.module.styles'
import { OverlapCardHolder } from '../overlap-card-holder'
import {
  BOOKMARK_ICON,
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
import { transformCardMapping } from '@poker-shots/utils'

export const HandInfoHeader = React.memo((props: HandInfoHeaderProps) => {
  const { handData, selectedGameType, onBookmarkClick, isTagBookmarked, isRivalHand } = props

  const {
    playerCards,
    tableCards,
    doubleBoardCards,
    tableRitCards,
    tableRit2Cards,
    winLoss,
    profit_loss_bb,
    hand_features,
    startDateTime,
    isHandTagged,
    handId,
    sessionId,
    winnerArray,
    totalPots,
    total_pot_bb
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

  const playerCardsToShow = isRivalHand ? (transformCardMapping(winnerArray?.[0]?.player_cards) || []) : playerCards
  const updatedWinLoss = extractNumericValue(winLoss)
  const isWinning = updatedWinLoss > 0
  const isWinningAmountZero = updatedWinLoss === 0
  const isBookmarked = isHandTagged || isTagBookmarked
  const tagMarkedIcon = isBookmarked ? BOOKMARKED_ICON : BOOKMARK_ICON
  const profitInfo = `${convertNumberToCommasKLC(winLoss, true)}`
  const profitLossBb = `${profit_loss_bb}BB`
  const profitColor = isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redD5
  const profitLabelStyle = isWinningAmountZero ? styles.ZeroLabel : isWinning ? styles.ProfitLabel : styles.LossLabel

  const renderProfitLossIcon = useCallback(
    () => <ProfitLossIconComponent isWinningAmountZero={isWinningAmountZero} isWinning={isWinning} />,
    [isWinningAmountZero, isWinning]
  )
  const renderPotIcon = useCallback(() => <CustomImage source={getImage('grouped_coins')} style={styles.GroupedCoins} />, [])

  return (
    <View style={styles.container}>
      <View style={[styles.CardsView, styles.handDataItem]}>
        <View
          style={styles.cardHolder}
        >
          <OverlapCardHolder
            cards={[playerCardsToShow]}
            cardHeight={CARD_DIMENSIONS.cardHeight}
            cardWidth={CARD_DIMENSIONS.cardWidth}
            frontCardType="classic"
            backCardType="classic"
          />
        </View>
      </View>
      <View
        style={[
          styles.CardsView,
          styles.handDataItem,
          doubleBoardCards.length || tableRitCards.length || tableRit2Cards?.length ? styles.DoubleCardsView : null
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
      <View style={styles.handDataItem}>
        {!isRivalHand
          ? <VerticalItemInfo
            icon={renderProfitLossIcon()}
            information={profitInfo}
            label={profitLossBb}
            primaryColor={profitColor}
            labelStyle={profitLabelStyle}
          />
          : <VerticalItemInfo
            icon={renderPotIcon()}
            information={`${totalPots}`}
            label={`(${total_pot_bb}BB)`}
            primaryColor={colors.palette.black00}
            secondaryColor={colors.palette.black00}
          />}
      </View>
      <View style={styles.handDataItem}>
        <View style={styles.GameTypeContainer}>
          {GAME_TYPE_LIST.map((type) => (hand_features.includes(type) ?
            <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type])} style={styles.gameTypeIcon} />
            :
            <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type + '_disabled'])} style={styles.gameTypeIcon} />
          ))}
        </View>
      </View>
      <View style={styles.handDataItem}>
        <Text style={styles.Date}>{startDateTime}</Text>
      </View>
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
    </View>
  )
})
