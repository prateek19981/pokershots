import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { styles } from './hand-info-header.module.styles'
import { OverlapCardHolder } from '../overlap-card-holder'
import { BOOKMARK_ICON, BOOKMARKED_ICON, CARD_DIMENSIONS, HAND_HISTORY_HIT_SLOP, SESSION_LISTING_PLAY_ICON } from '../hand-listing-item/hand-listing.constants'
import { VerticalItemInfo } from '../vertical-item-info'
import IconComponent from '../hand-listing-item/icon-component/icon-component'
import { Api, convertNumberToCommasKLC } from '@poker-shots/services'
import { colors } from '@poker-shots/theme'
import { CustomImage } from '../custom-image'
import { GAME_TYPE_VS_IMAGE } from '../session-listing-card/session-listing-card.constants'
import { extractNumericValue } from '../hand-listing-card/hand-listing-card.helper'
import { getImage } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { HandInfoHeaderProps } from './hand-info-header.types'
import { useQuery } from '@tanstack/react-query'

const HandInfoHeader = (props: HandInfoHeaderProps) => {
  const { handData, selectedGameType, onBookmarkClick, isTagBookmarked } = props

  const { playerCards, tableCards, doubleBoardCards, tableRitCards, winLoss, profit_loss_bb, hand_features, startDateTime, isHandTagged, handId, sessionId } = handData || {}

  const [fetchingReplayerData, setFetchingReplayerData] = useState(false)
  const [requestTimestamp, setRequestTimestamp] = useState(0)
  const [replayerData, setReplayerData] = useState({})

  const fetchHandReplayerData = async () => {
    const result = await Api.getReplayerInfo({
      hand_id: handId,
      game_type: selectedGameType === 'tournament' ? 'tournament' : 'zoompoker',
      session_id: sessionId
    })
    setReplayerData(result?.msg)
    return result
  }

  const { data: handReplayerData, error: errorInHandReplayerData } = useQuery({
    queryKey: [`replayer-${handId}-${sessionId}-${requestTimestamp}`],
    queryFn: fetchHandReplayerData,
    enabled: fetchingReplayerData
  })

  const onHandPlayPressed = useCallback(() => {
    setFetchingReplayerData(true)
    setRequestTimestamp(Date.now())
  }, [])

  useEffect(() => {
    if (Object.keys(replayerData || {}).length) {
      // send event to desktop for replayer request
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

  const updatedWinLoss = winLoss ? extractNumericValue(winLoss) : 0
  const isWinning = updatedWinLoss > 0
  const isWinningAmountZero = updatedWinLoss === 0
  const isGameTypesAvailable = hand_features && hand_features.length > 0
  const tagMarkedIcon = (isHandTagged || isTagBookmarked) ? BOOKMARKED_ICON : BOOKMARK_ICON

  return (
    <View style={styles.container}>
      <View style={[styles.CardsView, styles.handDataItem]}>
        <View
          style={{
            height: CARD_DIMENSIONS.cardHeight,
            width: playerCards.length * CARD_DIMENSIONS.cardWidth,
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <OverlapCardHolder
            cards={[playerCards]}
            cardHeight={CARD_DIMENSIONS.cardHeight}
            cardWidth={CARD_DIMENSIONS.cardWidth}
            frontCardType="classic"
            backCardType="classic"
          />
        </View>
      </View>
      <View style={[styles.CardsView, styles.handDataItem, doubleBoardCards.length || tableRitCards.length ? styles.DoubleCardsView : null]}>
        <View
          style={styles.tableCardsContainer}
        >
          <OverlapCardHolder
            cards={[tableCards, doubleBoardCards.length ? doubleBoardCards : tableRitCards]}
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
        <VerticalItemInfo
          icon={<IconComponent isWinningAmountZero={isWinningAmountZero} isWinning={isWinning} />}
          information={`${convertNumberToCommasKLC(winLoss, true)}`}
          label={`(${profit_loss_bb}BB)`}
          primaryColor={isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redD5}
          labelStyle={isWinningAmountZero ? styles.ZeroLabel : isWinning ? styles.ProfitLabel : styles.LossLabel}
        />
      </View>
      {isGameTypesAvailable && <View style={styles.handDataItem}>
        <View style={styles.GameTypeContainer}>
          {hand_features.map((type) => (
            <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type])} style={styles.gameTypeIcon} />
          ))}
        </View>
      </View>}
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
}

export default React.memo(HandInfoHeader)
