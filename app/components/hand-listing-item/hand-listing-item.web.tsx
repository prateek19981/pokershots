import React, { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import styles from './hand-listing-item.module.styles'
import { HandListingItemProps } from './hand-listing-item.types'
import { BOOKMARK_ICON, BOOKMARKED_ICON, CARD_DIMENSIONS, HAND_HISTORY_HIT_SLOP, SESSION_LISTING_PLAY_ICON } from './hand-listing.constants'
import { OverlapCardHolder } from '../overlap-card-holder'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { VerticalItemInfo } from '../vertical-item-info'
import { extractNumericValue } from '../hand-listing-card/hand-listing-card.helper'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { colors } from '@poker-shots/theme'
import IconComponent from './icon-component/icon-component'
import { CustomImage } from '../custom-image'
import { GAME_TYPE_VS_IMAGE } from '../session-listing-card/session-listing-card.constants'
import { getImage } from '@poker-shots/assets'
import { useQuery } from '@tanstack/react-query'
import { Api } from '@poker-shots/services'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '@poker-shots/constants'

const HandListingItem = (props: HandListingItemProps) => {
  const { data, isFirst, isLast, selectedGameType, onBookmarkClick, screenName, isTournament, screenNameRef } = props

  const navigation = useNavigation<NavigationType>()

  const { playerCards, tableCards, doubleBoardCards, tableRitCards, winLoss, profit_loss_bb, hand_features, startDateTime, isHandTagged, handId } = data || {}
  console.log('data', data)

  const [fetchingReplayerData, setFetchingReplayerData] = useState(false)
  const [requestTimestamp, setRequestTimestamp] = useState(0)
  const [replayerData, setReplayerData] = useState({})

  const updatedWinLoss = extractNumericValue(winLoss)
  const isWinning = updatedWinLoss > 0
  const isWinningAmountZero = updatedWinLoss === 0
  const isGameTypesAvailable = hand_features && hand_features.length > 0
  const tagMarkedIcon = isHandTagged ? BOOKMARKED_ICON : BOOKMARK_ICON

  const fetchHandReplayerData = async () => {
    const result = await Api.getReplayerInfo({
      hand_id: data.handId,
      game_type: selectedGameType === 'tournament' ? 'tournament' : 'zoompoker',
      session_id: data.sessionId
    })
    setReplayerData(result?.msg)
    return result
  }

  const { data: handReplayerData, error: errorInHandReplayerData } = useQuery({
    queryKey: [`replayer-${data.handId}-${data.sessionId}-${requestTimestamp}`],
    queryFn: fetchHandReplayerData,
    enabled: fetchingReplayerData
  })

  const onHandItemClick = useCallback(() => {
    createGAEvent(GA_EVENT_NAMES.HAND_CARD_CLICKED, { screenName })
    navigation.navigate(ScreensMap.HandInfoScreen.name, {
      handData: data,
      selectedGameType,
      screenName,
      screenNameRef,
      isTournament
    })
  }, [screenName, data, selectedGameType])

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

  return (
    <View style={[styles.handItemContainer, isFirst && styles.handItemContainerFirst, isLast && styles.handItemContainerLast]}>
      <CustomTouchableOpacity style={styles.handDataContainer} onPress={onHandItemClick}>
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
        {!isTournament && <View style={styles.handDataItem}>
          {isGameTypesAvailable && <View style={styles.GameTypeContainer}>
            {hand_features.map((type) => (
              <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type])} style={styles.gameTypeIcon} />
            ))}
          </View>}
        </View>}
        <View style={styles.handDataItem}>
          <Text style={styles.Date}>{startDateTime}</Text>
        </View>
      </CustomTouchableOpacity>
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
        <CustomTouchableOpacity onPress={() => onBookmarkClick(handId)}>
          <CustomImage source={getImage(tagMarkedIcon)} style={styles.IconStyle} />
        </CustomTouchableOpacity>
      </View>
    </View>
  )}

export default HandListingItem