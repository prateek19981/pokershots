import React, { useEffect } from 'react'
import { StyleProp, Text, View, ViewStyle } from 'react-native'
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { CardType, getImage } from '../../../assets/images'
import { CustomImage } from '../../../components/custom-image'
import { CustomTouchableOpacity } from '../../../components/custom-touchable-opacity'
import { Device } from '../../../utils/device'
import { getPointCoordinates, PlayerPoints } from '../layout'
import { NUMBER_OF_DEAL_CARDS, PLAYER_WIN_PERCENT_GRADIENT, styles } from './player-cards.styles'
import { CARD_ASPECT_RATIO, CARD_HEIGHT, CARD_WIDTH } from '../odds-calculator.styles'
import { IconCard } from '../../../components/icon-card'
import { APIResult } from '@poker-shots/types'
import { LinearGradient } from 'expo-linear-gradient'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../../utils/ga-events'

export interface Probabilities {
  player_id: number
  tiePer: number
  winPer: number
  winChance: number
}

interface PlayerCardInterface {
  points: PlayerPoints
  playerCards: { [key: number]: string[] }
  percentages: APIResult | {}
  selectedCardPosition: { playerIndex: number; cardIndex: number } | null
  onEmptyCardSelect: (playerIndex: number, cardIndex: number, translateX: number, translateY: number) => void
  showStats: boolean
  containerRef: any
  showTutorialStat?: boolean
}

export const DelayedCardView = ({ card, style }: { card: CardType; style?: StyleProp<ViewStyle> }) => {
  const opacity = useSharedValue(0)
  const animatedStyles = useAnimatedStyle(() => ({
    opacity: opacity.value
  }))

  useEffect(() => {
    opacity.value = withDelay(500, withTiming(1, { duration: 100 }))
  }, [])

  if (!card) return null
  return (
    <Animated.View style={animatedStyles}>
      <IconCard cardType={card as any} style={[styles.Card, style]} />
    </Animated.View>
  )
}

export const PlayerCards = (props: PlayerCardInterface) => {
  const {
    points,
    playerCards,
    selectedCardPosition,
    onEmptyCardSelect,
    percentages = {},
    showStats = false,
    showTutorialStat = false
  } = props

  const handleEmptyCardTap = (playerIndex: number, cardIndex: number, translateX, translateY) => {
    createGAEvent(GA_EVENT_NAMES.ADD_PLAYER_CARD_CLICKED, {
      cardPosition: `${playerIndex}${cardIndex}`,
      screenName: GA_SCREEN_NAMES.ODDS_CALCULATOR
    })
    onEmptyCardSelect(playerIndex, cardIndex, translateX, translateY)
  }

  const getAnimatedStyle = (playerIndex: number, cardIndex: number) =>
    useAnimatedStyle(() => {
      const isSelected = selectedCardPosition?.playerIndex === playerIndex && selectedCardPosition?.cardIndex === cardIndex

      const width = interpolate(isSelected ? 1 : 0, [0, 1], [CARD_WIDTH, CARD_WIDTH])
      const height = interpolate(isSelected ? 1 : 0, [0, 1], [CARD_HEIGHT, CARD_WIDTH / CARD_ASPECT_RATIO])

      return {
        width,
        height
      }
    })

  const animateHighlightCard = (playerIndex: number, cardIndex: number) =>
    useAnimatedStyle(() => {
      const isSelected = selectedCardPosition?.playerIndex === playerIndex && selectedCardPosition?.cardIndex === cardIndex
      return {
        opacity: interpolate(isSelected ? 1 : 0, [0, 1], [0, 1])
      }
    })

  return (
    <>
      {points.seats?.map((point, playerIndex) => {
        const params = point.params
        const seatShiftTimeline = point.seatShiftTimeline
        const tutorialPlayerIndex = Object.keys(playerCards).find((key) => playerCards[key].length === 2) || '-1'

        const isPlayerMatching = parseInt(tutorialPlayerIndex) === playerIndex

        const playerWinInfo = percentages?.data?.[0]?.hands?.filter((player) => +player.player_id === playerIndex + 1)?.[0]
        const showWinPercent = playerWinInfo || (showTutorialStat && isPlayerMatching)

        const coords = getPointCoordinates(params.value, seatShiftTimeline)
        const containerStyle = useAnimatedStyle(() => ({
          transform: [{ translateX: coords.translateX }, { translateY: coords.translateY }]
        }))

        return (
          <Animated.View key={playerIndex} style={[styles.CardsContainer, containerStyle]}>
            <View style={styles.Center}>
              <View style={styles.Flex}>
                {Array.from({ length: NUMBER_OF_DEAL_CARDS }, (_, cardIndex) => {
                  const card = playerCards[playerIndex]?.[cardIndex] // Get the card if assigned
                  return (
                    <CustomTouchableOpacity
                      activeOpacity={0.8}
                      key={`${playerIndex}-${cardIndex}`}
                      onPress={() => handleEmptyCardTap(playerIndex, cardIndex, coords.translateX, coords.translateY)} // Only select empty cards
                    >
                      <Animated.View style={[styles.CardContainer, getAnimatedStyle(playerIndex, cardIndex)]}>
                        <CustomImage source={getImage('card_container')} style={[styles.Card, styles.Absolute]} contentFit="fill" />
                        {card && <DelayedCardView card={card} />}
                        <Animated.View style={[styles.HighlightCard, animateHighlightCard(playerIndex, cardIndex)]}>
                          <CustomImage source={getImage('card_selected')} style={styles.Card} contentFit="fill" />
                        </Animated.View>
                      </Animated.View>
                    </CustomTouchableOpacity>
                  )
                })}
              </View>
            </View>
            <LinearGradient
              colors={PLAYER_WIN_PERCENT_GRADIENT}
              locations={showWinPercent ? [0.2, 0.7] : [1, 1]}
              style={[
                styles.PlayerTextContainer,
                {
                  borderWidth: showWinPercent ? 1 : 0,
                  borderRadius: showWinPercent ? 6 : 2
                }
              ]}
            >
              <Text style={styles.PlayerTextInner}>Player {playerIndex + 1}</Text>

              {showTutorialStat && isPlayerMatching ? (
                <View style={styles.PercentageContainer}>
                  <View style={styles.StatContainer}>
                    <Text style={styles.Percentage}>Win</Text>
                    <Text style={styles.PercentageBold}>99%</Text>
                  </View>
                  <View style={styles.StatContainer}>
                    <Text style={styles.Percentage}>Tie</Text>
                    <Text style={styles.PercentageBold}>1%</Text>
                  </View>
                </View>
              ) : null}
              {playerWinInfo ? (
                <View style={styles.PercentageContainer}>
                  <View style={styles.StatContainer}>
                    <Text style={styles.Percentage}>Win</Text>
                    <Text style={styles.PercentageBold}>{`${playerWinInfo.winPer}%`}</Text>
                  </View>
                  <View style={styles.StatContainer}>
                    <Text style={styles.Percentage}>Tie</Text>
                    <Text style={styles.PercentageBold}>{`${playerWinInfo.tiePer}%`}</Text>
                  </View>
                </View>
              ) : null}
            </LinearGradient>
          </Animated.View>
        )
      })}
    </>
  )
}
