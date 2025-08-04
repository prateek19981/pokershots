import React, { useCallback, useMemo, useState } from 'react'
import { Pressable, Text, TouchableOpacity, View } from 'react-native'
import { CustomImage } from '../custom-image'
import { getImage } from '@poker-shots/assets'
import { transformCardMapping } from '@poker-shots/utils'
import { OverlapCardHolder } from '../overlap-card-holder'
import { styles } from './rival-hand-listing-item.module.styles'
import { GAME_TYPE_LIST, GAME_TYPE_VS_IMAGE } from '../session-listing-card/session-listing-card.constants'
import { VerticalItemInfo } from '../vertical-item-info'
import { colors } from '@poker-shots/theme'
import { WinnerSection } from '../rival-hand-listing-card/components/winner-section'
import { BOOKMARK_ICON, BOOKMARKED_ICON, CARD_DIMENSIONS } from '../hand-listing-item/hand-listing.constants'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { ScreensMap } from '../../constants/routes.constants'
import { useNavigation } from '@react-navigation/native'
import { RivalHandData } from '../rival-hand-listing-section/rival-hand-listing-section.props'

interface RivalHandListingItemProps {
  data: RivalHandData
  isFirst: boolean
  selectedGameType: string
  onBookmarkClick: (handId: string) => void
  screenName?: string
  isTournament?: boolean
  screenNameRef?: React.RefObject<string>
  handleWinnerData?: any
  setIsWinnersSheetVisible?: any
  isLast?: boolean
}

export const RivalHandListingItem = React.memo((props: RivalHandListingItemProps) => {
  const { data, onBookmarkClick, isTournament, handleWinnerData, setIsWinnersSheetVisible, isFirst, screenName, screenNameRef, selectedGameType, isLast } = props

  const { winnerArray, playerCards, tableCards, doubleBoardCards, tableRitCards, hand_features = [], startDateTime, totalPots, total_pot_bb } = data || {}

  const [isHovered, setIsHovered] = useState(false)

  const navigation = useNavigation<NavigationType>()

  const boardCards = useMemo(() => [tableCards, doubleBoardCards.length ? doubleBoardCards : tableRitCards], [tableCards, doubleBoardCards, tableRitCards])
  const handId = data.handId?.toString() || data.handId
  const isHandTagged = data.isHandTagged || false
  const tagMarkedIcon = isHandTagged ? BOOKMARKED_ICON : BOOKMARK_ICON
  const winnerCards = transformCardMapping(winnerArray?.[0]?.player_cards) || playerCards || []
  const rowStyles = useMemo(() => [styles.TableRow, isFirst && styles.TableRowFirst], [isFirst])

  const handleHoverIn = useCallback(() => {
    setIsHovered(true)
  }, [])
  const handleHoverOut = useCallback(() => {
    setIsHovered(false)
  }, [])

  const onHandClick = useCallback(() => {
    createGAEvent(GA_EVENT_NAMES.HAND_CARD_CLICKED, { screenName })
    navigation.push(ScreensMap.HandInfoScreen.name, {
      handData: data,
      selectedGameType,
      screenName,
      screenNameRef,
      isTournament,
      isRivalHand: true
    })
  }, [screenName, screenNameRef, selectedGameType, isTournament, navigation, data])

  const handleBookmarkClick = useCallback((e: any) => {
    e.stopPropagation()
    onBookmarkClick(handId)
  }, [onBookmarkClick, handId])

  const renderWinningCards = useCallback(() => (
    <View style={[styles.TableCell, styles.TableCellFirst, isHovered && styles.TableCellHovered, isLast && styles.TableCellLastRow]}>
      <View style={styles.CardContainer}>
        <OverlapCardHolder
          cards={[winnerCards]}
          cardHeight={CARD_DIMENSIONS.cardHeight}
          cardWidth={CARD_DIMENSIONS.cardWidth}
          frontCardType="classic"
          backCardType="classic"
        />
      </View>
    </View>
  ), [winnerCards, isHovered])

  const renderBoardCards = useCallback(() => (
    <View style={[styles.TableCell, isHovered && styles.TableCellHovered, isLast && styles.TableCellLastRow]}>
      <View style={styles.CardContainer}>
        <OverlapCardHolder
          cards={boardCards}
          cardHeight={CARD_DIMENSIONS.cardHeight}
          cardWidth={CARD_DIMENSIONS.cardWidth}
          isBoardCard
          frontCardType="classic"
          backCardType="classic"
        />
      </View>
    </View>
  ), [boardCards, isHovered])

  const renderPotValue = useCallback(() => (
    <View style={[styles.TableCell, isHovered && styles.TableCellHovered, isLast && styles.TableCellLastRow]}>
      <VerticalItemInfo
        icon={<CustomImage source={getImage('grouped_coins')} style={styles.GroupedCoins} />}
        information={`${totalPots}`}
        label={`(${total_pot_bb}BB)`}
        primaryColor={colors.palette.black212}
        labelStyle={styles.Label}
      />
    </View>
  ), [totalPots, total_pot_bb, isHovered])

  const renderGameType = useCallback(() => (
    <View style={[styles.TableCell, isHovered && styles.TableCellHovered, isLast && styles.TableCellLastRow]}>
      {!isTournament
        ? (
          <View style={styles.GameTypeContainer}>
            {GAME_TYPE_LIST.map((type) => (
              hand_features.includes(type)
                ? (
                  <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type])} style={styles.gameTypeIcon} />
                )
                : (
                  <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type + '_disabled'])} style={styles.gameTypeIcon} />
                )
            ))}
          </View>
        )
        : null}
    </View>
  ), [isTournament, hand_features, isHovered])

  const renderWinners = useCallback(() => (
    <View style={[styles.TableCell, isHovered && styles.TableCellHovered, isLast && styles.TableCellLastRow]}>
      <WinnerSection
        setIsWinnersSheetVisible={setIsWinnersSheetVisible}
        winnerArray={winnerArray}
        handleWinnerData={handleWinnerData}
      />
    </View>
  ), [winnerArray, setIsWinnersSheetVisible, handleWinnerData, isHovered])

  const renderDuration = useCallback(() => (
    <View style={[styles.TableCell, isHovered && styles.TableCellHovered, isLast && styles.TableCellLastRow]}>
      <Text style={styles.TableCellText}>
        {startDateTime}
      </Text>
    </View>
  ), [startDateTime, isHovered])

  const renderReplay = useCallback(() => (
    <View style={[styles.TableCellSticky, styles.TableCellLast, isHovered && styles.TableCellHovered, isLast && styles.TableCellLastRow]}>
      <View style={styles.ActionButtons}>
        <TouchableOpacity style={styles.HandPlayButton}>
          <CustomImage source={getImage('session_listing_play_icon')} style={styles.ReplayButtonIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleBookmarkClick} style={styles.BookmarkButton}>
          <CustomImage source={getImage(tagMarkedIcon)} style={styles.BookmarkIcon} />
        </TouchableOpacity>
      </View>
    </View>
  ), [tagMarkedIcon, handleBookmarkClick, isHovered])

  return (
    <Pressable style={rowStyles} onPress={onHandClick} onHoverIn={handleHoverIn} onHoverOut={handleHoverOut}>
      {renderWinningCards()}
      {renderBoardCards()}
      {renderPotValue()}
      {!isTournament && renderGameType()}
      {renderWinners()}
      {renderDuration()}
      {renderReplay()}
    </Pressable>
  )
})