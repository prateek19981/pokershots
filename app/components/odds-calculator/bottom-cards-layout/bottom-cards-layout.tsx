import React, { JSX, forwardRef, useImperativeHandle, useState, useCallback, useRef, useEffect, memo } from 'react'
import { View } from 'react-native'
import { styles } from './bottom-cards-layout.styles'
import { IconCard } from '../../icon-card'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withDelay, withSequence, withRepeat } from 'react-native-reanimated'
import { getPointCoordinates, PlayerPoints } from '../../../screens/odds-calculator/layout'
import { findNodeHandle, UIManager } from 'react-native'
import { Device } from '@poker-shots/utils'
import { CARD_HEIGHT, CARD_WIDTH } from '@poker-shots/screens'
import { getImage } from '../../../assets/images'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../../utils/ga-events'

/**
 * Utility function to measure a React Native component
 * @param {Object} ref - A ref to the React Native component
 * @returns {Promise<Object>} - A promise that resolves with the measurement
 * {
 *   x: number,
 *   y: number,
 *   width: number,
 *   height: number,
 *   pageX: number,
 *   pageY: number
 * }
 */
export const measureComponent = async (ref) => {
  if (!ref || !ref.current) {
    throw new Error('Invalid ref provided. Make sure the ref is correctly attached.')
  }

  const handle = findNodeHandle(ref.current)
  if (!handle) {
    throw new Error('Unable to find node handle for the ref.')
  }

  return new Promise((resolve, reject) => {
    UIManager.measure(handle, (x, y, width, height, pageX, pageY) => {
      if (width && height) {
        resolve({ x, y, width, height, pageX, pageY })
      } else {
        reject(new Error('Unable to measure component.'))
      }
    })
  })
}

type CardType = 'OS' | 'OC' | 'OD' | 'OH'
const CARD_RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
const SUITS = { OS: 'S', OC: 'C', OD: 'D', OH: 'H' }

interface BottomCardsLayoutProps {
  onCardSelect: (card: string) => void
  playerCards: { [key: number]: string[] }
  points: PlayerPoints
  communityCards: string[]
  communityCardsRefs: any
  showHand: boolean
}

export const cardSuitMap = Object.fromEntries(Object.entries(SUITS).map(([key, suit]) => [key, CARD_RANKS.map((rank) => `${rank}${suit}`)]))
const cardsMap: Array<CardType> = ['OS', 'OC', 'OD', 'OH']

// Function to detect changes
const detectChanges = (prev, current) => {
  const changes = {}

  // Check for added keys or new values in arrays
  for (const key in current) {
    const prevArray = prev[key] || []
    const currentArray = current[key] || []
    const newValues = currentArray.filter((value) => !prevArray.includes(value))
    if (newValues.length > 0) {
      changes[key] = {
        newValue: newValues?.[0],
        isSecond: currentArray.indexOf(newValues?.[0]) > 0
      } // Store new values for this key
    }
  }

  return changes
}

const detectChangeInArray = (prev, current) => {
  const newValue = current?.filter((value) => !prev?.includes(value))
  const newValueIndex = current.indexOf(newValue?.[0])
  return {
    newValue,
    newValueIndex
  }
}

const CardItem = memo(({ playerCards, communityCards, card, handleCardPress, getCardAlreadySelected, points, communityCardsRefs }) => {
  const animatedCardPositionX = useSharedValue(0)
  const animatedCardPositionY = useSharedValue(0)
  const prevPlayerCardsRef = useRef(playerCards)
  const prevCommunityCardsRef = useRef(communityCards)
  const selfRef = useRef()

  const animateCard = useRef((moveX, moveY) => {
    animatedCardPositionX.value = withTiming(moveX, { duration: 100 })
    animatedCardPositionY.value = withTiming(moveY, { duration: 100 })
  }).current

  useEffect(() => {
    const prevData = prevPlayerCardsRef.current
    const changes = detectChanges(prevData, playerCards)
    if (prevData) {
      points.seats.map(async (point) => {
        const params = point.params
        const seatShiftTimeline = point.seatShiftTimeline
        const coords = getPointCoordinates(params.value, seatShiftTimeline)
        if (changes[String(params.value.seatId)] && changes[String(params.value.seatId)]?.newValue == card) {
          const isSecondCard = changes[String(params.value.seatId)].isSecond
          const layout = (await measureComponent(selfRef)) || {}
          const left = Device.tableWidth / 2.4
          const top = Device.tableHeight / 2 + Device.tableShift / 1.6
          const moveX = coords.translateX - layout.pageX + left + (isSecondCard ? CARD_WIDTH : 0)
          const moveY = coords.translateY - layout.pageY + top - CARD_HEIGHT / 2.4 - (Device.isAndroid ? Device.statusBarHeight : 0)
          animateCard(moveX, moveY)
        }
      })
    }
    prevPlayerCardsRef.current = JSON.parse(JSON.stringify(playerCards))
  }, [playerCards])

  useEffect(() => {
    const prevCommunityCards = prevCommunityCardsRef.current
    const communityCardsChanges = detectChangeInArray(prevCommunityCards, communityCards)
    if (communityCardsChanges.newValue == card && communityCardsChanges.newValueIndex != -1) {
      const destinationCardRef = communityCardsRefs.current[communityCardsChanges.newValueIndex]
      communityCardsChanges.newValue.forEach(async () => {
        const layout = (await measureComponent(selfRef)) || {}
        const moveX = destinationCardRef?.layout?.pageX - layout.pageX - CARD_WIDTH / 10
        const moveY = destinationCardRef?.layout?.pageY - layout.pageY - CARD_HEIGHT / 3
        animateCard(moveX, moveY)
      })
    }
    prevCommunityCardsRef.current = JSON.parse(JSON.stringify(communityCards))
  }, [communityCards])

  const getAnimatedStyle = (card: string) => {
    const isCardSelected = getCardAlreadySelected(card) // Check if card is selected by any player

    return useAnimatedStyle(() => ({
      transform: [
        { scale: isCardSelected ? withDelay(500, withTiming(0.9, { duration: 100 })) : withTiming(1) },
        {
          translateX: isCardSelected
            ? withSequence(withTiming(animatedCardPositionX.value, { duration: 500 }), withTiming(0, { duration: 0 }))
            : 0
        },
        {
          translateY: isCardSelected
            ? withSequence(withTiming(animatedCardPositionY.value, { duration: 500 }), withTiming(0, { duration: 0 }))
            : 0
        }
      ],
      opacity: isCardSelected ? withDelay(600, withTiming(0.4, { duration: 0 })) : withTiming(1) // Adjust opacity if the card is selected
    }))
  }
  const animatedStyle = getAnimatedStyle(card)

  return (
    <Animated.View ref={selfRef} key={card} style={animatedStyle}>
      <CustomTouchableOpacity onPress={() => handleCardPress(card)} style={styles.RowStaticCardsContainer}>
        <IconCard cardType={card as any} style={styles.RowStaticCards} />
      </CustomTouchableOpacity>
    </Animated.View>
  )
})

export const BottomCardsLayout = forwardRef(
  (
    { onCardSelect, playerCards, communityCards, points, communityCardsRefs, showHand = false }: BottomCardsLayoutProps,
    ref
  ): JSX.Element => {
    const [selectedSuit, setSelectedSuit] = useState<CardType>('OS')
    const [selectedCard, setSelectedCard] = useState<string | null>(null)
    const animatedCard = useSharedValue<string | null>(null)

    const animatedHandX = useSharedValue(0)
    const animatedHandY = useSharedValue(0)
    const animatedHandOpacity = useSharedValue(1)

    const handStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: animatedHandX.value }, { translateY: animatedHandY.value }],
      opacity: animatedHandOpacity.value
    }))

    useEffect(() => {
      if (showHand) {
        const handAnimation = withRepeat(withSequence(withTiming(-10, { duration: 500 }), withTiming(10, { duration: 500 })), -1, true)
        animatedHandX.value = handAnimation
        animatedHandY.value = handAnimation
      }
    }, [animatedHandX, animatedHandY, showHand])

    useEffect(() => {
      if (selectedCard) {
        animatedHandOpacity.value = withTiming(0, { duration: 300 })
      }
    }, [selectedCard])

    const changeSuite = (card: CardType) => {
      setSelectedSuit(card)
    }

    const getCardAlreadySelected = useCallback(
      (card) => Object.values(playerCards).flat().includes(card) || communityCards.includes(card), // Check if card is selected by any player
      [playerCards, communityCards]
    )

    const handleCardPress = (card: string) => {
      createGAEvent(GA_EVENT_NAMES.PLAYER_CARD_CLICKED, {
        playerCardName: card,
        screenName: GA_SCREEN_NAMES.ODDS_CALCULATOR
      })
      const isCardSelected = getCardAlreadySelected(card) // Check if card is selected by any player

      if (!isCardSelected) {
        onCardSelect(card)
        setSelectedCard(card)
        animatedCard.value = card
      }
    }

    useImperativeHandle(ref, () => ({
      getSelectedCard: () => selectedCard
    }))

    const getCardStyles = (suitKey) => ({
      opacity: selectedSuit === suitKey ? 1 : 0,
      transform: [
        {
          scale: selectedSuit === suitKey ? 1 : 0
        }
      ],
      display: selectedSuit === suitKey ? 'flex' : 'none' // Avoids rendering issues
    })

    return (
      <View style={styles.Container}>
        <View style={styles.StaticCardContainer}>
          {cardsMap.map((card) => (
            <CustomTouchableOpacity
              key={card}
              onPress={() => changeSuite(card)}
              style={selectedSuit === card ? styles.SelectedCard : styles.StaticCards}
            >
              <IconCard cardType={card} style={styles.InnerCard} />
            </CustomTouchableOpacity>
          ))}
        </View>

        <View style={styles.CardsContainer}>
          {Object.entries(cardSuitMap)?.map(([suitKey, suitCards]) => (
            <Animated.View style={[styles.CardsContainer, getCardStyles(suitKey)]}>
              {selectedSuit === suitKey
                ? suitCards.map((card, index) => (
                    <CardItem
                      key={index}
                      playerCards={playerCards}
                      communityCards={communityCards}
                      card={card}
                      handleCardPress={handleCardPress}
                      getCardAlreadySelected={getCardAlreadySelected}
                      points={points}
                      communityCardsRefs={communityCardsRefs}
                    />
                  ))
                : null}
            </Animated.View>
          ))}
        </View>
        {showHand ? <Animated.Image source={getImage('hand_pointer')} style={[styles.HandImage, handStyle]} /> : null}
      </View>
    )
  }
)
