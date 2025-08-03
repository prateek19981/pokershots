import React, { useCallback, useMemo } from 'react'
import { Text, TouchableOpacity } from 'react-native'
import { RivalHandData } from '../hand-listing-section/hand-listing-section.props'
import { CustomImage } from '../custom-image'
import { getImage } from '@poker-shots/assets'
import { transformCardMapping } from '@poker-shots/utils'
import { OverlapCardHolder } from '../overlap-card-holder'
import { styles } from './rival-hand-listing-item.module.styles'
import './rival-hand-listing-item.web.css'
import { GAME_TYPE_LIST, GAME_TYPE_VS_IMAGE } from '../session-listing-card/session-listing-card.constants'
import { VerticalItemInfo } from '../vertical-item-info'
import { colors } from '@poker-shots/theme'
import { WinnerSection } from '../rival-hand-listing-card/components/winner-section'
import { BOOKMARK_ICON, BOOKMARKED_ICON, CARD_DIMENSIONS } from '../hand-listing-item/hand-listing.constants'

interface RivalHandListingItemProps {
  data: RivalHandData
  isFirst: boolean
  isLast: boolean
  selectedGameType: string
  onBookmarkClick: (handId: string) => void
  screenName?: string
  isTournament?: boolean
  screenNameRef?: React.RefObject<string>
  handleWinnerData?: any
  setIsWinnersSheetVisible?: any
}

export const RivalHandListingItem = React.memo((props: RivalHandListingItemProps) => {
  const { data, isFirst, onBookmarkClick, isTournament, handleWinnerData, setIsWinnersSheetVisible } = props

  const { winnerArray, playerCards, tableCards, doubleBoardCards, tableRitCards, hand_features = [], startDateTime, totalPots, total_pot_bb } = data || {}

  const boardCards = useMemo(() => [tableCards, doubleBoardCards.length ? doubleBoardCards : tableRitCards], [tableCards, doubleBoardCards, tableRitCards])
  const handId = data.handId?.toString() || data.handId
  const isHandTagged = data.isHandTagged || false
  const tagMarkedIcon = isHandTagged ? BOOKMARKED_ICON : BOOKMARK_ICON
  const winnerCards = transformCardMapping(winnerArray?.[0]?.player_cards) || playerCards || []

  const handleBookmarkClick = useCallback((e: any) => {
    e.stopPropagation()
    onBookmarkClick(handId)
  }, [onBookmarkClick, handId])

  const renderWinningCards = useCallback(() => (
    <div className="rival-hand-listing-item-cell">
      <div className="rival-hand-listing-item-card-container">
        <OverlapCardHolder
          cards={[winnerCards]}
          cardHeight={CARD_DIMENSIONS.cardHeight}
          cardWidth={CARD_DIMENSIONS.cardWidth}
          frontCardType="classic"
          backCardType="classic"
        />
      </div>
    </div>
  ), [winnerCards])

  const renderBoardCards = useCallback(() => (
    <div className="rival-hand-listing-item-cell">
      <div className="rival-hand-listing-item-card-container">
        <OverlapCardHolder
          cards={boardCards}
          cardHeight={CARD_DIMENSIONS.cardHeight}
          cardWidth={CARD_DIMENSIONS.cardWidth}
          isBoardCard
          frontCardType="classic"
          backCardType="classic"
        />
      </div>
    </div>
  ), [boardCards])

  const renderPotValue = useCallback(() => (
    <div className="rival-hand-listing-item-cell">
      <VerticalItemInfo
        icon={<CustomImage source={getImage('grouped_coins')} style={styles.GroupedCoins} />}
        information={`${totalPots}`}
        label={`(${total_pot_bb}BB)`}
        primaryColor={colors.palette.black212}
        labelStyle={styles.Label}
      />
    </div>
  ), [totalPots, total_pot_bb])

  const renderGameType = useCallback(() => (
    <div className="rival-hand-listing-item-cell">
      {!isTournament
        ? (
          <div className="rival-hand-listing-item-game-type-container">
            {GAME_TYPE_LIST.map((type) => (
              hand_features.includes(type)
                ? (
                  <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type])} style={styles.gameTypeIcon} />
                )
                : (
                  <CustomImage key={type} source={getImage(GAME_TYPE_VS_IMAGE[type + '_disabled'])} style={styles.gameTypeIcon} />
                )
            ))}
          </div>
        )
        : null}
    </div>
  ), [isTournament, hand_features])

  const renderWinners = useCallback(() => (
    <div className="rival-hand-listing-item-cell">
      <WinnerSection
        setIsWinnersSheetVisible={setIsWinnersSheetVisible}
        winnerArray={winnerArray}
        handleWinnerData={handleWinnerData}
      />
    </div>
  ), [winnerArray, setIsWinnersSheetVisible, handleWinnerData])

  const renderDuration = useCallback(() => (
    <div className="rival-hand-listing-item-cell rival-hand-listing-item-cell-last">
      <Text style={styles.TableCellText}>
        {startDateTime}
      </Text>
    </div>
  ), [startDateTime])

  const renderReplay = useCallback(() => (
    <div className={`rival-hand-listing-item-sticky-cell ${isFirst ? 'rival-hand-listing-item-sticky-cell-first' : ''}`}>
      <div className="rival-hand-listing-item-action-buttons">
        <TouchableOpacity style={styles.HandPlayButton}>
          <CustomImage source={getImage('session_listing_play_icon')} style={styles.ReplayButtonIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleBookmarkClick} style={styles.BookmarkButton}>
          <CustomImage source={getImage(tagMarkedIcon)} style={styles.BookmarkIcon} />
        </TouchableOpacity>
      </div>
    </div>
  ), [tagMarkedIcon, handleBookmarkClick])

  return (
    <>
      {renderWinningCards()}
      {renderBoardCards()}
      {renderPotValue()}
      {!isTournament && renderGameType()}
      {renderWinners()}
      {renderDuration()}
      {renderReplay()}
    </>
  )
})