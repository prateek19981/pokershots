import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { ActivityIndicator, GestureResponderEvent, Pressable, Text, View } from 'react-native'
import styles from './hand-listing-item.module.styles'
import { HandListingItemProps } from './hand-listing-item.props'
import {
  BOOKMARK_UNTAGGED_ICON,
  BOOKMARKED_ICON,
  CARD_DIMENSIONS,
  HAND_HISTORY_HIT_SLOP,
  SESSION_LISTING_PLAY_ICON,
  TOURNAMENT,
  ZOOMPOKER
} from './hand-listing.constants'
import { OverlapCardHolder } from '../overlap-card-holder'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { VerticalItemInfo } from '../vertical-item-info'
import { extractNumericValue } from '../hand-listing-card/hand-listing-card.helper'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { colors } from '@poker-shots/theme'
import ProfitLossIconComponent from './profit-loss-icon-component/profit-loss-icon-component'
import { CustomImage } from '../custom-image'
import { GAME_TYPE_LIST, GAME_TYPE_VS_IMAGE } from '../session-listing-card/session-listing-card.constants'
import { getImage } from '@poker-shots/assets'
import { useQuery } from '@tanstack/react-query'
import { Api } from '@poker-shots/services'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '@poker-shots/constants'

export const HandListingItem = (props: HandListingItemProps) => {
  const { data, isFirst, isLast, selectedGameType, onBookmarkClick, screenName, isTournament, screenNameRef } = props

  const navigation = useNavigation<NavigationType>()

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
    handId
  } = data || {}

  const [fetchingReplayerData, setFetchingReplayerData] = useState(false)
  const [requestTimestamp, setRequestTimestamp] = useState(0)
  const [replayerData, setReplayerData] = useState({})
  const [isHovered, setIsHovered] = useState(false)

  const updatedWinLoss = extractNumericValue(winLoss)
  const isWinning = updatedWinLoss > 0
  const isWinningAmountZero = updatedWinLoss === 0
  const tagMarkedIcon = isHandTagged ? BOOKMARKED_ICON : BOOKMARK_UNTAGGED_ICON

  const fetchHandReplayerData = async () => {
    const result = await Api.getReplayerInfo({
      hand_id: data.handId,
      game_type: selectedGameType === TOURNAMENT ? TOURNAMENT : ZOOMPOKER,
      session_id: data.sessionId
    })
    const { msg } = result || {}
    setReplayerData(msg)
    return result
  }

  const { data: handReplayerData, error: errorInHandReplayerData } = useQuery({
    queryKey: [`replayer-${data.handId}-${data.sessionId}-${requestTimestamp}`],
    queryFn: fetchHandReplayerData,
    enabled: fetchingReplayerData
  })

  const onHandItemClick = useCallback(() => {
    createGAEvent(GA_EVENT_NAMES.HAND_CARD_CLICKED, { screenName })
    navigation.push(ScreensMap.HandInfoScreen.name, {
      handData: data,
      selectedGameType,
      screenName,
      screenNameRef,
      isTournament
    })
  }, [screenName, data, selectedGameType])

  const onHandItemHoverIn = useCallback(() => {
    setIsHovered(true)
  }, [])
  const onHandItemHoverOut = useCallback(() => {
    setIsHovered(false)
  }, [])

  const handleBookmarkClick = useCallback((e: GestureResponderEvent) => {
    e.stopPropagation()
    onBookmarkClick(handId)
  }, [onBookmarkClick, handId])

  const onHandPlayPressed = useCallback((e: GestureResponderEvent) => {
    e.stopPropagation()
    setFetchingReplayerData(true)
    setRequestTimestamp(Date.now())
  }, [setFetchingReplayerData, setRequestTimestamp])

  const renderReplayerIcon = useCallback(
    () =>
      fetchingReplayerData
        ? (
          <ActivityIndicator size={'small'} />
        )
        : (
          <CustomImage source={getImage(SESSION_LISTING_PLAY_ICON)} resizeMode="contain" style={styles.ReplayButtonIcon} />
        ),
    [fetchingReplayerData]
  )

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

  const handItemContainerStyle = useMemo(
    () => [styles.handItemContainerWrapper, isLast && styles.handItemContainerLast, isHovered && styles.handItemContainerWrapperHovered],
    [isLast, isHovered]
  )

  const handItemStyle = useMemo(
    () => [styles.handItemContainer, isHovered && styles.handItemContainerHovered],
    [isHovered]
  )
  const boardCardsStyle = useMemo(
    () => [
      styles.CardsView,
      styles.handDataItem,
      doubleBoardCards.length || tableRitCards.length || tableRit2Cards?.length ? styles.DoubleCardsView : null
    ],
    [doubleBoardCards.length, tableRitCards.length, tableRit2Cards?.length]
  )
  const boardCards = useMemo(
    () => [tableCards, doubleBoardCards?.length ? doubleBoardCards : tableRitCards, tableRit2Cards],
    [tableCards, doubleBoardCards, tableRitCards, tableRit2Cards]
  )
  const profitLossColor = useMemo(
    () => (isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redD5),
    [isWinningAmountZero, isWinning]
  )
  const profitLossLabelStyle = useMemo(
    () => (isWinningAmountZero ? styles.ZeroLabel : isWinning ? styles.ProfitLabel : styles.LossLabel),
    [isWinningAmountZero, isWinning]
  )

  const renderPlayerCardsSection = useCallback(() => (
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
  ), [playerCards])

  const renderTableCardsSection = useCallback(() => (
    <View style={boardCardsStyle}>
      <View style={styles.tableCardsContainer}>
        <OverlapCardHolder
          cards={boardCards}
          cardHeight={CARD_DIMENSIONS.cardHeight}
          cardWidth={CARD_DIMENSIONS.cardWidth}
          isBoardCard
          isDoubleBoard={doubleBoardCards.length > 0}
          frontCardType="classic"
          backCardType="classic"
        />
      </View>
    </View>
  ), [boardCardsStyle, boardCards, doubleBoardCards.length])

  const renderProfitLossSection = useCallback(() => (
    <View style={styles.handDataItem}>
      <VerticalItemInfo
        icon={<ProfitLossIconComponent isWinningAmountZero={isWinningAmountZero} isWinning={isWinning} />}
        information={`${convertNumberToCommasKLC(winLoss, true)}`}
        label={`(${profit_loss_bb}BB)`}
        primaryColor={profitLossColor}
        labelStyle={profitLossLabelStyle}
      />
    </View>
  ), [isWinningAmountZero, isWinning, winLoss, profit_loss_bb, profitLossColor, profitLossLabelStyle])

  const renderGameTypeIcon = useCallback((type: string) => hand_features.includes(type)
    ? (
      <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type])} style={styles.gameTypeIcon} />
    )
    : (
      <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type + '_disabled'])} style={styles.gameTypeIcon} />
    ), [hand_features])

  const renderGameTypeSection = useCallback(() => {
    if (isTournament) return null

    return (
      <View style={styles.gameFeatures}>
        <View style={styles.GameTypeContainer}>
          {GAME_TYPE_LIST.map(renderGameTypeIcon)}
        </View>
      </View>
    )
  }, [isTournament, renderGameTypeIcon])

  const renderDateSection = useCallback(() => (
    <View style={styles.handDataItem}>
      <Text style={styles.Date}>{startDateTime}</Text>
    </View>
  ), [startDateTime])

  const renderPlayButtonSection = useCallback(() => (
    <View style={styles.ActionButtons}>
      <CustomTouchableOpacity hitSlop={HAND_HISTORY_HIT_SLOP} style={[styles.HandPlayButton, isHovered && styles.HandPlayButtonHovered]} onPress={onHandPlayPressed}>
        {renderReplayerIcon()}
      </CustomTouchableOpacity>
    </View>
  ), [isHovered, onHandPlayPressed, renderReplayerIcon])

  const renderBookmarkButtonSection = useCallback(() => (
    <View style={styles.ActionButtons}>
      <CustomTouchableOpacity onPress={handleBookmarkClick}>
        <CustomImage source={getImage(tagMarkedIcon)} style={styles.IconStyle} />
      </CustomTouchableOpacity>
    </View>
  ), [handleBookmarkClick, tagMarkedIcon])

  return (
    <View style={handItemContainerStyle}>
      <Pressable style={handItemStyle} onHoverIn={onHandItemHoverIn} onHoverOut={onHandItemHoverOut} onPress={onHandItemClick}>
        <CustomTouchableOpacity style={styles.handDataContainer} onPress={onHandItemClick}>
          {renderPlayerCardsSection()}
          {renderTableCardsSection()}
          {renderProfitLossSection()}
          {renderGameTypeSection()}
          {renderDateSection()}
        </CustomTouchableOpacity>
        {renderPlayButtonSection()}
        {renderBookmarkButtonSection()}
      </Pressable>
    </View>
  )
}
