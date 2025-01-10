import React, { useCallback } from 'react'
import { View } from 'react-native'
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated'
import { NUMBER_OF_COMMUNITY_CARDS, styles } from './community-cards.styles'
import { CustomImage, CustomTouchableOpacity, CustomFastText, IconCard } from '@poker-shots/components'
import { getImage } from '../../../assets/images'
import { Device } from '../../../utils/device'

interface CommunityCardProps {
  communityCards: string[]
  selectedCommunityCardPosition: number | null
  onEmptyCardSelect: (cardIndex: number) => void
}

enum CARD_LABELS {
  FLOP = 'Flop',
  TURN = 'Turn',
  RIVER = 'River'
}

export const CommunityCards = (props: CommunityCardProps) => {
  const { communityCards, selectedCommunityCardPosition, onEmptyCardSelect } = props

  const getLabel = useCallback((cardIndex: number) => {
    if (cardIndex === 1) return CARD_LABELS.FLOP
    if (cardIndex === 3) return CARD_LABELS.TURN
    if (cardIndex === 4) return CARD_LABELS.RIVER
    return null
  }, [])

  return (
    <View style={styles.CommunityCardsContainer}>
      {Array.from({ length: NUMBER_OF_COMMUNITY_CARDS }, (_, cardIndex) => {
        const card = communityCards?.[cardIndex]

        // Inline animation hooks for deterministic usage
        const highlightStyle = useAnimatedStyle(() => {
          const isSelected = selectedCommunityCardPosition === cardIndex

          return {
            opacity: interpolate(isSelected ? 1 : 0, [0, 1], [0, 1])
          }
        }, [selectedCommunityCardPosition])

        return (
          <View
            key={cardIndex}
            style={{
              marginLeft: (cardIndex > 2 ? 8 : 3) * Device.tableScale
            }}
          >
            <CustomTouchableOpacity onPress={() => onEmptyCardSelect(cardIndex)}>
              {card ? (
                <IconCard cardType={card as any} style={styles.Card} />
              ) : (
                <View style={styles.Card}>
                  <CustomImage source={getImage('card_container')} style={styles.Card} contentFit="fill" />
                  <Animated.View style={[styles.HighlightCard, highlightStyle]}>
                    <CustomImage source={getImage('card_selected')} style={styles.HighlightCard} contentFit="fill" />
                  </Animated.View>
                </View>
              )}
            </CustomTouchableOpacity>
            {/* Label Text */}
            <CustomFastText style={styles.CardLabel}>{getLabel(cardIndex)}</CustomFastText>
          </View>
        )
      })}
    </View>
  )
}
