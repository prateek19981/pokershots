import React, { useState, JSX } from 'react'
import { OverlapCardHolder } from '../overlap-card-holder'
import { styles } from './hand-listing-card.styles'
import { colors } from '@poker-shots/theme'
import { CardType, getImage } from '@poker-shots/assets'
import { LinearGradient } from 'expo-linear-gradient'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { getFormattedGameBalance } from '@poker-shots/utils'
import { VerticalItemInfo } from '../vertical-item-info'
import { CustomImage } from '../custom-image'
import { GestureResponderEvent, Image, Text, TouchableOpacity, View, Modal, TextInput } from 'react-native'
import { DoubleDeckerCard } from '../double-decker-card'

const profitImage = require('../../assets/images/session-listing-card/profit.webp')
const lossImage = require('../../assets/images/session-listing-card/loss.webp')

const CARD_DIMENSIONS = {
  cardHeight: 30,
  cardWidth: 20,
  overlapMargin: 20
}
const HAND_HISTORY_HIT_SLOP = { top: 20, right: 20, bottom: 20, left: 20 }

interface HandListingCardProps {
  data: {
    handId: string
    startDateTime: string
    playerCards: CardType[]
    tableCards: CardType[]
    tableRitCards: CardType[]
    doubleBoardCards: CardType[]
    winLoss: number
    bigBlind: number
    splashAmount: number
    megaSplashDropped: boolean
    bombAnte: number
    isBombPot: boolean
  }
  onItemPress: () => void
  onHandPlayPress: (event: GestureResponderEvent) => void
  showHandPlayIcon: boolean
}

export const HandListingCard = (props: HandListingCardProps): JSX.Element => {
  const { data, showHandPlayIcon, onItemPress, onHandPlayPress } = props
  const {
    handId,
    startDateTime,
    playerCards,
    tableCards,
    tableRitCards,
    doubleBoardCards,
    winLoss,
    bigBlind,
    splashAmount,
    megaSplashDropped,
    bombAnte,
    isBombPot
  } = data
  const [editingTag, setEditingTag] = useState(false)
  const tripleBoardCards: CardType[] = doubleBoardCards.length || tableRitCards.length ? ['5H', 'TC', '2C', '8S', '9H'] : []
  const isWinning = +winLoss > 0
  const isWinningAmountZero = +winLoss === 0

  const IconComponent = ({ isWinningAmountZero, isWinning }: { isWinningAmountZero: boolean; isWinning: boolean }): JSX.Element => {
    if (isWinningAmountZero) {
      return (
        <View style={styles.FlexContainerBetween}>
          <CustomImage source={profitImage} resizeMode="contain" style={styles.AmountSectionIcon} />
          <CustomImage source={lossImage} resizeMode="contain" style={styles.AmountSectionIcon} />
        </View>
      )
    }

    return <CustomImage source={isWinning ? profitImage : lossImage} resizeMode="contain" style={styles.AmountSectionIcon} />
  }

  const onBookmarkClick = () => {
    setEditingTag(true)
  }

  const handleCancelEdit = () => {
    setEditingTag(false)
  }

  const handleSaveTag = () => {
    setEditingTag(false)
  }

  const MainInfoComponent = (): JSX.Element => (
    <View>
      <View style={styles.FlexContainerBetween}>
        <Text style={styles.HandId}>
          Hand Id: {handId}
          {/* TODO: Add Icon from icomoon */}
        </Text>
        <View style={styles.DateContainer}>
          <Text style={styles.Date}>{startDateTime}</Text>
          <TouchableOpacity onPress={onBookmarkClick}>
            <CustomImage source={getImage('bookmark_icon')} style={styles.bookmarkIcon} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.DividerContainer}>
        <View style={styles.DashedDivider} />
      </View>

      <View style={styles.FlexCardsContainer}>
        {/* My Cards Section */}
        <View style={styles.CardsView}>
          <View style={{ height: CARD_DIMENSIONS.cardHeight, width: playerCards.length * CARD_DIMENSIONS.cardWidth }}>
            <OverlapCardHolder
              cards={[playerCards]}
              cardHeight={CARD_DIMENSIONS.cardHeight}
              cardWidth={CARD_DIMENSIONS.cardWidth}
              frontCardType="classic"
              backCardType="classic"
            />
          </View>
          <Text style={styles.Label}>My Cards</Text>
        </View>

        {/* Divider Line */}
        <LinearGradient colors={[colors.palette.grey06, colors.palette.grey524, colors.palette.grey06]} style={styles.GradientLine} />

        {/* Board Cards Section */}
        <View
          style={[
            styles.CardsView,
            tripleBoardCards.length
              ? styles.TripleCardsView
              : doubleBoardCards.length || tableRitCards.length
              ? styles.DoubleCardsView
              : null
          ]}
        >
          <View style={{ width: tableCards.length ? tableCards.length * CARD_DIMENSIONS.cardWidth : 5 * CARD_DIMENSIONS.cardWidth }}>
            <OverlapCardHolder
              cards={[
                tableCards,
                doubleBoardCards.length ? doubleBoardCards : tableRitCards,
                tripleBoardCards.length ? tripleBoardCards : []
              ]}
              cardHeight={CARD_DIMENSIONS.cardHeight}
              cardWidth={CARD_DIMENSIONS.cardWidth}
              isBoardCard
              isDoubleBoard={doubleBoardCards.length > 0}
              frontCardType="classic"
              backCardType="classic"
            />
          </View>
          <Text style={styles.Label}>Board Cards</Text>
        </View>
      </View>

      <View style={styles.DividerContainer}>
        <View style={styles.DashedDivider} />
      </View>

      <View style={styles.FlexContainerBetween}>
        {/* Profit/Loss Section */}
        <VerticalItemInfo
          icon={<IconComponent isWinningAmountZero={isWinningAmountZero} isWinning={isWinning} />}
          information={`${convertNumberToCommasKLC(winLoss, true)}`}
          subInformation={`(${getFormattedGameBalance(winLoss, bigBlind, true)})`}
          label="Profit/Loss"
          primaryColor={isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redA80}
          secondaryColor={isWinningAmountZero ? colors.palette.gold32 : isWinning ? colors.palette.green16 : colors.palette.red1606}
        />

        {/* Replay Hand Section */}
        {showHandPlayIcon ? (
          <TouchableOpacity hitSlop={HAND_HISTORY_HIT_SLOP} style={styles.HandPlayButton} onPress={onHandPlayPress}>
            <CustomImage
              source={require('../../assets/images/session-listing-card/play-icon.webp')}
              resizeMode="contain"
              style={styles.AmountSectionIcon}
            />
            <Text style={styles.ReplayText}>Replay Hand</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      {editingTag && (
        <Modal visible={!!editingTag} animationType="slide" transparent>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <CustomImage source={getImage('tag_icon')} resizeMode="contain" style={styles.tagIcon} />
                <Text style={styles.modalTitle}>Add Hand to existing tags</Text>
              </View>
              {/* <TextInput style={styles.modalInput} value={newTagName} onChangeText={setNewTagName} placeholder="Tag name" /> */}
              <View style={styles.modalButtonContainer}>
                <TouchableOpacity style={styles.editModal} onPress={handleCancelEdit}>
                  <Text style={styles.btncancel}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.modalButton} onPress={handleSaveTag}>
                  <Text style={styles.modalButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}
    </View>
  )

  const HeaderComponent = (): JSX.Element | null => {
    if (splashAmount || isBombPot) {
      return (
        <View style={styles.HeaderContainer}>
          {isBombPot && (
            <View style={styles.SplashContainer}>
              <Text style={styles.SplashText}>BOMB POT: </Text>
              <Text style={styles.SplashAmount}>{`${bombAnte / bigBlind}BB Ante`}</Text>
            </View>
          )}
          {splashAmount && (
            <View style={styles.SplashContainer}>
              <Text style={styles.SplashText}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH: `}</Text>
              <Text style={styles.SplashAmount}>{convertNumberToCommasKLC(splashAmount, true, false)}</Text>
            </View>
          )}
        </View>
      )
    }
    return null
  }

  return (
    <DoubleDeckerCard
      topContainerComponent={<HeaderComponent />}
      mainInfoComponent={<MainInfoComponent />}
      customStyles={styles.CustomStyles}
      onPress={onItemPress}
      mainInfoStyles={styles.MainInfo}
    />
  )
}
