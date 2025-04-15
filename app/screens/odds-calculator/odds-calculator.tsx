import React, { useCallback, useEffect, useRef, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { getImage } from '../../assets/images'
import { CustomImage } from '../../components/custom-image'
import { ScreenHeader } from '../../components/screen-header'
import { CommunityCards } from './community-cards'
import { useGamePoints } from './layout'
import { styles } from './odds-calculator.styles'
import { PlayerCards } from './player-cards'
import { BottomCardsLayout, CustomFastText, CustomTouchableOpacity } from '@poker-shots/components'
import { PopupMessage } from '../../components/popup-message'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { APIResult } from '@poker-shots/types'
import { Api } from '@poker-shots/services'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { useTutorialStore } from '../../store/tutorial-store'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'

const PERIMETER_POINTS_COUNT = 100
const NUMBER_OF_SEATS = 6
const DEFAULT_SELECTED_CARD = { playerIndex: 0, cardIndex: 0, translateX: 0, translateY: 0 }

export const OddsCalculator = () => {
  const points = useGamePoints('odds-calculator', NUMBER_OF_SEATS, 1, PERIMETER_POINTS_COUNT)
  const { showTutorial, setShowTutorial } = useTutorialStore()
  const queryClient = useQueryClient()

  // State to track the currently selected card position
  const [selectedCardPosition, setSelectedCardPosition] = useState<{ playerIndex: number; cardIndex: number } | null>(
    showTutorial ? null : DEFAULT_SELECTED_CARD
  )
  // State to track player cards
  const [playerCards, setPlayerCards] = useState<{ [key: number]: string[] }>({})
  const [showStats, setShowStats] = useState<boolean>(false)
  const [showTutorialStat, setShowTutorialStat] = useState<boolean>(false)
  // State to track community cards
  const [communityCards, setCommunityCards] = useState<string[]>([])
  // State to track the currently selected community card position
  const [selectedCommunityCardPosition, setSelectedCommunityCardPosition] = useState<number | null>(null)

  const popupMessageRef = useRef(null)
  const containerRef = useRef()
  const communityCardsRefs = useRef(Object.fromEntries([...Array(7).keys()].map((i) => [i, {}])))
  const [tutorialStep, setTutorialStep] = useState<number>(0)
  const [tutorialVisible, setTutorialVisible] = useState<boolean>(true)
  const opacity = useSharedValue(0) // Dark overlay opacity
  const cardHighlightScale = useSharedValue(1) // Scale for player card highlighting
  const bottomCardsOpacity = useSharedValue(0.5)
  const bottomZIndex = useSharedValue(5)
  const bottomCardZIndex = useSharedValue(1)

  useEffect(() => {
    if (tutorialVisible && tutorialStep === 0) {
      // Animate overlay darkening
      opacity.value = withTiming(0.8, { duration: 500 })

      // Animate player cards highlighting
      cardHighlightScale.value = withTiming(1, { duration: 500 })
    } else if (tutorialStep === 1) {
      cardHighlightScale.value = withTiming(0.8, { duration: 500 })
      bottomZIndex.value = withTiming(25, { duration: 500 })
      bottomCardZIndex.value = withTiming(25, { duration: 500 })
    }
  }, [tutorialVisible, tutorialStep])

  const overlayStyle = useAnimatedStyle(() => ({
    backgroundColor: `rgba(0, 0, 0, ${opacity.value})`,
    zIndex: bottomZIndex.value
  }))
  const bottomCardsStyle = useAnimatedStyle(() => ({
    opacity: bottomCardsOpacity.value,
    zIndex: bottomCardZIndex.value
  }))

  const highlightStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardHighlightScale.value }]
  }))

  // Handle selection of an empty community card slot
  const handleEmptyCommunityCardSelect = (cardIndex: number) => {
    if (communityCards[cardIndex]) {
      // If the slot already has a card, deselect it and clear the slot
      setCommunityCards((prev) => {
        const updatedCards = [...prev]
        updatedCards[cardIndex] = null // Clear the card at the index
        return updatedCards
      })
    } else {
      // Otherwise, set or clear the selected slot
      setSelectedCardPosition(null) // Reset player card selection
    }
    setSelectedCommunityCardPosition((prev) => (prev === cardIndex ? null : cardIndex))
  }

  // Handle selection of an empty player card slot
  const handleEmptyPlayerCardSelect = (playerIndex: number, cardIndex: number, translateX, translateY) => {
    if (tutorialStep === 0) {
      setTutorialStep(1)
      bottomCardsOpacity.value = withTiming(1, { duration: 500 })
    }

    if (playerCards[playerIndex]?.[cardIndex]) {
      // If the slot already has a card, remove it
      setPlayerCards((prev) => {
        const updatedCards = { ...prev }
        updatedCards[playerIndex][cardIndex] = null // Remove the card
        updatedCards[playerIndex] = updatedCards[playerIndex].filter(Boolean) // Remove empty slots
        if (updatedCards[playerIndex].length === 0) delete updatedCards[playerIndex] // Remove player if no cards left
        return updatedCards
      })
      // call refetch after state update
      setTimeout(() => {
        refetch()
      }, 0)
    } else {
      // Otherwise, set or clear the selected slot
      setSelectedCardPosition((prev) =>
        prev?.playerIndex === playerIndex && prev.cardIndex === cardIndex ? null : { playerIndex, cardIndex, translateX, translateY }
      )
      setSelectedCommunityCardPosition(null) // Reset community card selection
    }
  }

  // Highlight the next available community card slot
  const highlightCommunityCard = (updatedCards) => {
    const startIndex = selectedCommunityCardPosition !== null ? selectedCommunityCardPosition + 1 : 0

    // Find the next available community card slot
    let nextPosition = -1
    for (let i = 0; i < 5; i++) {
      const index = (startIndex + i) % 5 // Circular index
      if (!updatedCards[index]) {
        nextPosition = index
        break
      }
    }

    if (nextPosition === -1) {
      // If no community slots are available, loop through player cards to find the first empty slot
      for (let playerIndex = 0; playerIndex < NUMBER_OF_SEATS; playerIndex++) {
        // Check for the first empty card slot in the current player's cards
        if (!playerCards[playerIndex] || playerCards[playerIndex].length < 2) {
          const nextCardIndex = playerCards[playerIndex]?.[0] ? 1 : 0 // Check which slot is empty
          setSelectedCardPosition({ playerIndex, cardIndex: nextCardIndex })
          setSelectedCommunityCardPosition(null)
          return
        }
      }

      setSelectedCommunityCardPosition(null)
    } else {
      // Set the next available community card slot
      setSelectedCommunityCardPosition(nextPosition)
    }
    setSelectedCardPosition(null) // Reset player card selection
  }

  // Handle selection of a card
  const handleCardSelect = (card: string) => {
    bottomCardsOpacity.value = withTiming(2, { duration: 500 })
    if (selectedCardPosition) {
      const { playerIndex, cardIndex } = selectedCardPosition

      const updatedCards = { ...playerCards }
      if (!updatedCards[playerIndex]) updatedCards[playerIndex] = []
      updatedCards[playerIndex][cardIndex] = card

      setPlayerCards(updatedCards)

      const isOneCardSelected =
        Object.keys(updatedCards).length === 1 && Object.values(updatedCards).every((cards) => cards.length === 1) && tutorialStep
      if (isOneCardSelected) {
        setTutorialStep(1.5)
        // play with timing
        bottomCardZIndex.value = withTiming(1, { duration: 1000 })
        bottomZIndex.value = withTiming(1, { duration: 1000 })
      }

      const endTutorial = Object.values(updatedCards).some((cards) => cards.length === 2) && tutorialStep

      if (endTutorial) {
        setShowTutorialStat(true)
        setTutorialStep(2)
        setTimeout(() => {
          setTutorialStep(3)
          setTutorialVisible(false)
          setShowTutorialStat(false)
          setShowTutorial(false)
        }, 2000)
      }

      const isTwoPlayersFilled = Object.keys(updatedCards).length === 2 && Object.values(updatedCards).every((cards) => cards.length === 2)
      // if the 2 players card slots are filled up
      if (isTwoPlayersFilled) {
        refetch()
        setShowStats(true)
      }

      const isMoreThanTwo = Object.keys(updatedCards).length >= 2 && Object.values(updatedCards).every((cards) => cards.length === 2)
      if (isMoreThanTwo) {
        refetch()
      }

      let nextPlayerIndex = playerIndex
      let nextCardIndex = cardIndex

      // Loop to find the next available player card slot
      while (true) {
        // if second card of player is filled up but not the first one
        if (cardIndex === 1 && !playerCards[playerIndex]?.[0]) {
          nextPlayerIndex = playerIndex
          nextCardIndex = 0
        } else {
          // Update card index (0 -> 1, then move to next player)
          nextCardIndex = nextCardIndex === 0 ? 1 : 0 // Toggle between 0 and 1
          if (nextCardIndex === 0) {
            nextPlayerIndex = (nextPlayerIndex + 1) % 6 // Loop back to 0 after 5
          }
        }

        if (!playerCards[nextPlayerIndex]?.[nextCardIndex]) break // Stop if slot is available

        if (nextPlayerIndex === playerIndex && nextCardIndex === cardIndex) {
          // If all player slots are filled, highlight community cards
          for (let i = 0; i < 5; i++) {
            if (!communityCards[i] && !isTwoPlayersFilled) {
              setSelectedCardPosition(null)
              setSelectedCommunityCardPosition(i)
              return
            }
          }

          // Clear selection if all slots are filled
          setSelectedCardPosition(null)
          setSelectedCommunityCardPosition(null)
          return
        }
      }

      // Highlight the next available slot
      setTimeout(() => {
        if (isTwoPlayersFilled) {
          highlightCommunityCard(communityCards)
        } else {
          setSelectedCardPosition({ playerIndex: nextPlayerIndex, cardIndex: nextCardIndex })
        }
      }, 400)
    } else if (selectedCommunityCardPosition !== null) {
      // Update community cards if a community card slot is selected
      const updatedCards = [...communityCards]
      updatedCards[selectedCommunityCardPosition] = card
      setCommunityCards(updatedCards)

      setTimeout(() => highlightCommunityCard(updatedCards), 400) // Move to the next community card slot
    } else {
      popupMessageRef.current?.show('Select an empty card spot', true) // Show error message
    }
  }

  const resetFetchedData = () => {
    queryClient.removeQueries({ queryKey: ['get-odds'] })
  }

  // Reset the table to its default state
  const resetTable = () => {
    setSelectedCardPosition(DEFAULT_SELECTED_CARD)
    setPlayerCards({})
    setCommunityCards([])
    setShowStats(false)
    setSelectedCommunityCardPosition(null)
    resetFetchedData()
    createGAEvent(GA_EVENT_NAMES.RESET_BUTTON_CLICKED, {
      screenName: GA_SCREEN_NAMES.ODDS_CALCULATOR
    })
  }

  const getPokerOdds = useCallback(async () => {
    const newCards = Object.entries(playerCards).reduce<{ player_id: number; hole_cards: string[] }[]>((acc, [key, value]) => {
      if (value.length === 2) {
        acc.push({
          player_id: +key + 1,
          hole_cards: value
        })
      }
      return acc
    }, [])

    const filteredCommunityCards = communityCards.filter((card) => card)

    const payload = {
      hands: newCards,
      community_cards: filteredCommunityCards,
      version: 'v2'
    }

    const result = await Api.getOddsPercentage(payload)
    return result
  }, [playerCards, communityCards])

  const { data: oddsData, refetch } = useQuery<APIResult>({
    queryKey: ['get-odds'],
    queryFn: getPokerOdds,
    enabled: false,
    retry: 3,
    retryDelay: 1000
  })

  useEffect(() => {
    const filledCardsCount = communityCards.filter(Boolean).length
    if (filledCardsCount >= 3 && filledCardsCount <= 5) {
      refetch()
    }
  }, [communityCards, refetch])

  useEffect(
    () => () => {
      resetFetchedData()
    },
    []
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Odds Calculator'} containerStyle={styles.ContainerStyle} />

      <PlayerCards
        points={points}
        playerCards={playerCards}
        selectedCardPosition={selectedCardPosition}
        onEmptyCardSelect={handleEmptyPlayerCardSelect}
        percentages={oddsData ?? {}}
        showStats={showStats}
        containerRef={containerRef}
        showTutorialStat={showTutorialStat && showTutorial}
      />

      {tutorialStep < 3 && tutorialVisible && showTutorial ? (
        <>
          <Animated.View style={[tutorialStyles.Overlay, overlayStyle]} pointerEvents="none" />
          {tutorialStep < 1 ? (
            <Animated.View style={[styles.Highlight, highlightStyle]}>
              <CustomImage source={getImage('tap_to_place')} resizeMode="contain" style={styles.TapImage} />
            </Animated.View>
          ) : null}
        </>
      ) : null}
      {tutorialStep === 1 && showTutorial ? (
        <Animated.View style={[styles.TapCardContainer, bottomCardsStyle]}>
          <CustomImage source={getImage('tap_cards')} resizeMode="contain" style={styles.TapCardImage} />
        </Animated.View>
      ) : null}

      <CustomImage source={getImage('image_desk')} style={styles.TableContainer} resizeMode="contain" pointerEvents="none" />
      <CustomTouchableOpacity activeOpacity={0.6} style={styles.ResetButtonContainer} onPress={resetTable}>
        <CustomFastText style={styles.ResetText}>Reset</CustomFastText>
      </CustomTouchableOpacity>

      <CommunityCards
        communityCards={communityCards}
        selectedCommunityCardPosition={selectedCommunityCardPosition}
        onEmptyCardSelect={handleEmptyCommunityCardSelect}
        communityCardsRefs={communityCardsRefs}
        showTutorial={showTutorial}
      />

      <Animated.View style={[showTutorial ? bottomCardsStyle : {}, styles.BottomCardsContainer]}>
        <BottomCardsLayout
          onCardSelect={handleCardSelect}
          playerCards={playerCards}
          communityCards={communityCards}
          communityCardsRefs={communityCardsRefs}
          points={points}
          showHand={tutorialStep === 1 && showTutorial}
        />
      </Animated.View>

      <PopupMessage ref={popupMessageRef} containerStyle={styles.PopupMessageStyle} />
    </View>
  )
}

const tutorialStyles = StyleSheet.create({
  Overlay: {
    ...StyleSheet.absoluteFillObject
  }
})
