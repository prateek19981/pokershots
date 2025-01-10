import React, { useEffect, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { getImage } from '../../assets/images'
import { CustomImage } from '../../components/custom-image'
import { ScreenHeader } from '../../components/screen-header'
import { colors } from '../../theme/colors'
import { CommunityCards } from './community-cards'
import { useGamePoints } from './layout'
import { styles } from './odds-calculator.styles'
import { PlayerCards } from './player-cards'
import { BottomCardsLayout, CustomFastText, CustomTouchableOpacity } from '@poker-shots/components'
import { PopupMessage } from '../../components/popup-message'
import { useQuery } from '@tanstack/react-query'
import { APIResult } from '@poker-shots/types'
import { Api } from '@poker-shots/services'

const PERIMETER_POINTS_COUNT = 100
const NUMBER_OF_SEATS = 6
const DEFAULT_SELECTED_CARD = { playerIndex: 0, cardIndex: 0 }

export const OddsCalculator = () => {
  const points = useGamePoints('odds-calculator', NUMBER_OF_SEATS, 1, PERIMETER_POINTS_COUNT)
  // State to track the currently selected card position
  const [selectedCardPosition, setSelectedCardPosition] = useState<{ playerIndex: number; cardIndex: number } | null>(DEFAULT_SELECTED_CARD)
  // State to track player cards
  const [playerCards, setPlayerCards] = useState<{ [key: number]: string[] }>({})
  const [showStats, setShowStats] = useState<boolean>(false)
  // State to track community cards
  const [communityCards, setCommunityCards] = useState<string[]>([])
  // State to track the currently selected community card position
  const [selectedCommunityCardPosition, setSelectedCommunityCardPosition] = useState<number | null>(null)
  const popupMessageRef = React.useRef(null)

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
      setSelectedCommunityCardPosition((prev) => (prev === cardIndex ? null : cardIndex))
      setSelectedCardPosition(null) // Reset player card selection
    }
  }

  // Handle selection of an empty player card slot
  const handleEmptyPlayerCardSelect = (playerIndex: number, cardIndex: number) => {
    if (playerCards[playerIndex]?.[cardIndex]) {
      // If the slot already has a card, remove it
      setPlayerCards((prev) => {
        const updatedCards = { ...prev }
        updatedCards[playerIndex][cardIndex] = null // Remove the card
        updatedCards[playerIndex] = updatedCards[playerIndex].filter(Boolean) // Remove empty slots
        if (updatedCards[playerIndex].length === 0) delete updatedCards[playerIndex] // Remove player if no cards left
        return updatedCards
      })
    } else {
      // Otherwise, set or clear the selected slot
      setSelectedCardPosition((prev) =>
        prev?.playerIndex === playerIndex && prev.cardIndex === cardIndex ? null : { playerIndex, cardIndex }
      )
      setSelectedCommunityCardPosition(null) // Reset community card selection
    }
  }

  // Highlight the next available community card slot
  const highlightCommunityCard = () => {
    const startIndex = selectedCommunityCardPosition !== null ? selectedCommunityCardPosition + 1 : 0

    // Find the next available community card slot
    const nextPosition = Array.from({ length: 5 }).findIndex((_, i) => !communityCards[(startIndex + i) % 5])

    if (nextPosition === -1) {
      // loop through player cards and select the first empty available slot
      for (let playerIndex = 0; playerIndex < NUMBER_OF_SEATS; playerIndex++) {
        // Check for the first empty card slot in the current player's cards
        if (!playerCards[playerIndex] || playerCards[playerIndex].length < 2) {
          const nextCardIndex = playerCards[playerIndex]?.[0] ? 1 : 0 // Check which slot is empty
          setSelectedCardPosition({ playerIndex, cardIndex: nextCardIndex })
          return // Exit after finding the first empty slot
        }
      }

      setSelectedCardPosition(null)
    } else {
      // Otherwise, set the next available slot
      setSelectedCommunityCardPosition((startIndex + nextPosition) % 5)
      setSelectedCardPosition(null) // Reset player card selection
    }
  }

  // Handle selection of a card
  const handleCardSelect = (card: string) => {
    if (selectedCardPosition) {
      const { playerIndex, cardIndex } = selectedCardPosition

      const updatedCards = { ...playerCards }
      if (!updatedCards[playerIndex]) updatedCards[playerIndex] = []
      updatedCards[playerIndex][cardIndex] = card

      setPlayerCards(updatedCards)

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
      isTwoPlayersFilled ? highlightCommunityCard() : setSelectedCardPosition({ playerIndex: nextPlayerIndex, cardIndex: nextCardIndex })
    } else if (selectedCommunityCardPosition !== null) {
      // Update community cards if a community card slot is selected
      setCommunityCards((prev) => {
        const updatedCards = [...prev]
        updatedCards[selectedCommunityCardPosition] = card
        return updatedCards
      })

      highlightCommunityCard() // Move to the next community card slot
    } else {
      popupMessageRef.current?.show('Select an empty card spot', true) // Show error message
    }
  }

  // Reset the table to its default state
  const resetTable = () => {
    setSelectedCardPosition(DEFAULT_SELECTED_CARD)
    setPlayerCards({})
    setCommunityCards([])
    setShowStats(false)
    setSelectedCommunityCardPosition(null)
  }

  const getPokerOdds = async () => {
    const newCards = Object.keys(playerCards).map((item, index) => ({
      player_id: index + 1,
      hole_cards: playerCards[index]
    }))
    const payload = {
      hands: newCards,
      community_cards: communityCards,
      version: 'v2'
    }

    const result = await Api.getOddsPercentage(payload)
    return result
  }

  const {
    data: oddsData,
    isLoading,
    isError,
    refetch
  } = useQuery<APIResult>({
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

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Odds Calculator'} containerStyle={{ backgroundColor: colors.palette.black00 }} />
      <PlayerCards
        points={points}
        playerCards={playerCards}
        selectedCardPosition={selectedCardPosition}
        onEmptyCardSelect={handleEmptyPlayerCardSelect}
        percentages={oddsData ?? {}}
        showStats={showStats}
      />
      <CustomImage source={getImage('image_desk')} style={styles.TableContainer} resizeMode="contain" pointerEvents="none" />
      <CustomTouchableOpacity activeOpacity={0.6} style={styles.ResetButtonContainer} onPress={resetTable}>
        <CustomFastText style={styles.ResetText}>Reset</CustomFastText>
      </CustomTouchableOpacity>
      <CommunityCards
        communityCards={communityCards}
        selectedCommunityCardPosition={selectedCommunityCardPosition}
        onEmptyCardSelect={handleEmptyCommunityCardSelect}
      />
      <BottomCardsLayout onCardSelect={handleCardSelect} playerCards={playerCards} communityCards={communityCards} />
      <PopupMessage ref={popupMessageRef} containerStyle={styles.PopupMessageStyle} />
    </View>
  )
}
