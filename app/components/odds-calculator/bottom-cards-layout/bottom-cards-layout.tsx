import React, { JSX, forwardRef, useImperativeHandle, useMemo, useState, useCallback } from 'react'
import { View } from 'react-native'
import { styles } from './bottom-cards-layout.styles'
import { IconCard } from '../../icon-card'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated'

type CardType = 'OS' | 'OC' | 'OD' | 'OH'
const CARD_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
const SUITS = { OS: 'S', OC: 'C', OD: 'D', OH: 'H' }

interface BottomCardsLayoutProps {
  onCardSelect: (card: string) => void
  playerCards: { [key: number]: string[] }
  communityCards: string[]
}

export const cardSuitMap = Object.fromEntries(Object.entries(SUITS).map(([key, suit]) => [key, CARD_RANKS.map((rank) => `${rank}${suit}`)]))

export const BottomCardsLayout = forwardRef(({ onCardSelect, playerCards, communityCards }: BottomCardsLayoutProps, ref): JSX.Element => {
  const cardsMap: Array<CardType> = ['OS', 'OC', 'OD', 'OH']
  const [selectedSuit, setSelectedSuit] = useState<CardType>('OS')
  const [selectedCard, setSelectedCard] = useState<string | null>(null)

  const selectedSuitCards = cardSuitMap[selectedSuit] || []

  const [topCards, bottomCards] = useMemo(() => {
    const top = selectedSuitCards.slice(0, 7)
    const bottom = selectedSuitCards.slice(7)
    return [top, bottom]
  }, [selectedSuitCards])

  const animatedCard = useSharedValue<string | null>(null)

  const getCardAlreadySelected = useCallback(
    (card) => {
      return Object.values(playerCards).flat().includes(card) || communityCards.includes(card) // Check if card is selected by any player
    },
    [playerCards, communityCards]
  )

  const getAnimatedStyle = (card: string) => {
    const isCardSelected = getCardAlreadySelected(card) // Check if card is selected by any player

    return useAnimatedStyle(() => ({
      transform: [{ scale: isCardSelected ? withTiming(0.9, { duration: 100 }) : withTiming(1) }],
      opacity: isCardSelected ? withTiming(0.4, { duration: 100 }) : withTiming(1) // Adjust opacity if the card is selected
    }))
  }

  const changeSuite = (card: CardType) => {
    setSelectedSuit(card)
  }

  const handleCardPress = (card: string) => {
    const isCardSelected = getCardAlreadySelected(card) // Check if card is selected by any player

    if (!isCardSelected) {
      setSelectedCard(card)
      animatedCard.value = card
      onCardSelect(card)
    }
  }

  useImperativeHandle(ref, () => ({
    getSelectedCard: () => selectedCard
  }))

  return (
    <View style={styles.Container}>
      <View style={styles.StaticCardContainer}>
        {cardsMap?.map((card) => (
          <CustomTouchableOpacity
            key={card}
            onPress={() => changeSuite(card)}
            style={selectedSuit === card ? styles.SelectedCard : styles.StaticCards}
          >
            <IconCard cardType={card} style={styles.InnerCard} />
          </CustomTouchableOpacity>
        ))}
      </View>
      <View style={styles.AllCardsLayout}>
        <View style={styles.TopCards}>
          {topCards?.map((card) => {
            const animatedStyle = getAnimatedStyle(card)
            return (
              <Animated.View key={card} style={animatedStyle}>
                <CustomTouchableOpacity onPress={() => handleCardPress(card)} style={styles.RowStaticCardsContainer}>
                  <IconCard cardType={card as any} style={styles.RowStaticCards} />
                </CustomTouchableOpacity>
              </Animated.View>
            )
          })}
        </View>
        <View style={styles.BottomCards}>
          {bottomCards?.map((card) => {
            const animatedStyle = getAnimatedStyle(card)
            return (
              <Animated.View key={card} style={animatedStyle}>
                <CustomTouchableOpacity onPress={() => handleCardPress(card)} style={styles.RowStaticCardsContainer}>
                  <IconCard cardType={card as any} style={styles.RowStaticCards} />
                </CustomTouchableOpacity>
              </Animated.View>
            )
          })}
        </View>
      </View>
    </View>
  )
})
