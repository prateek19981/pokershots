import { Text, View, ViewStyle } from 'react-native'
import React, { useMemo, JSX } from 'react'
import { IconCard } from '../icon-card'
import { styles } from './overlap-card-holder.styles'
import { CardType, DeckType } from '@poker-shots/assets'

//TODO [Ankit] : Change all card deck type at the time of integration
interface OverlapCardHolderProps {
  cards: CardType[][]
  cardOverlapLeftMargin?: number
  cardOverlapTopMargin?: number
  cardHeight?: number
  cardWidth?: number
  style?: ViewStyle
  isBoardCard?: boolean
  noCardVisible?: boolean
  cardDeckAlignment?: 'left' | 'right'
  isDoubleBoard?: boolean
  backCardType?: DeckType
  frontCardType?: DeckType
}

const renderBackCards = (
  cardWidth: number,
  cardHeight: number,
  cardOverlapLeftMargin: number,
  backCardType: DeckType,
  cardDeckAlignment: string,
  holeCards: number = 5
): React.ReactNode[] => {
  const backCards: React.ReactNode[] = []
  for (let i = 0; i < holeCards; i++) {
    backCards.push(
      <IconCard
        key={`back-card-${i}`}
        cardType={'CB'}
        deckType={backCardType}
        contentFit={'cover'}
        style={[
          styles.BackCardIcon,
          styles.AbsolutePosition,
          { width: cardWidth, height: cardHeight },
          cardDeckAlignment === 'left' ? { left: i * cardOverlapLeftMargin } : { right: i * cardOverlapLeftMargin }
        ]}
      />
    )
  }
  return backCards
}

export const OverlapCardHolder = (props: OverlapCardHolderProps): JSX.Element => {
  const {
    cards,
    cardOverlapLeftMargin = 19,
    cardOverlapTopMargin = 24,
    cardHeight = 30,
    cardWidth = 20,
    style = {},
    isBoardCard = false,
    noCardVisible = true,
    cardDeckAlignment = 'left',
    isDoubleBoard = false,
    holeCards
    // backCardType = 'classic',
    // frontCardType = 'classic'
  } = props
  const backCardType: DeckType = 'classic'
  const frontCardType: DeckType = 'tabIcons'
  const processedCards = useMemo(() => {
    let updatedCards: typeof cards = []

    try {
      updatedCards = JSON.parse(JSON.stringify(cards))
    } catch (error) {
      return [...cards]
    }

    for (let row = 0; row < cards.length; row++) {
      if (row >= 1) {
        updatedCards[row] = updatedCards[row]?.filter((card, i) => card !== updatedCards[0][i] && card !== 'folded')
      }

      if (isBoardCard && updatedCards[row]?.length > 0 && (cards[0]?.length < 5 || isDoubleBoard)) {
        while (updatedCards[row]?.length < 5) {
          updatedCards[row]?.push('folded')
        }
      }
    }

    return updatedCards
  }, [cards, isBoardCard, isDoubleBoard])

  const cardsIconsAndHeight = useMemo(() => {
    const cardsIcon: React.ReactNode[][] = []
    let cardComponentHeight = cardHeight

    for (let row = 0; row < processedCards.length; row++) {
      cardsIcon.push([])

      if (row > 0 && processedCards[row]?.length > 0) {
        cardComponentHeight += cardOverlapTopMargin
      }

      for (let i = 0; i < processedCards[row]?.length; i++) {
        const backCard = processedCards[row][i]?.replace('folded', 'CB') as CardType

        cardsIcon[row]?.push(
          <IconCard
            key={`key${row}-${i}`}
            cardType={backCard}
            deckType={backCard === 'CB' ? backCardType : frontCardType}
            contentFit={'cover'}
            style={[
              backCard === 'CB' ? styles.BackCardIcon : styles.CardIcon,
              styles.AbsolutePosition,
              { width: cardWidth, height: cardHeight },
              { top: row * cardOverlapTopMargin },
              cardDeckAlignment === 'left' ? { left: i * cardOverlapLeftMargin } : { right: i * cardOverlapLeftMargin }
            ]}
          />
        )
      }
    }

    return { cardsIcon, cardComponentHeight }
  }, [processedCards, cardHeight, cardWidth, cardOverlapLeftMargin, cardOverlapTopMargin, backCardType, frontCardType, cardDeckAlignment])

  const dimensions = useMemo(() => {
    let maxRowCard = 0
    let secondRowWidth = 0

    processedCards.forEach((rowCards, row) => {
      maxRowCard = isBoardCard ? 5 : Math.max(maxRowCard, rowCards?.length || 0)
      // [TODO]: Check for crash
      if (rowCards && row === 1) {
        secondRowWidth = (rowCards?.length - 1) * cardOverlapLeftMargin + cardWidth
      }
    })

    const totalCardWidth = (maxRowCard - 1) * cardOverlapLeftMargin + cardWidth

    return { maxRowCard, totalCardWidth, secondRowWidth }
  }, [processedCards, cardWidth, cardOverlapLeftMargin, isBoardCard])

  const cardsData = {
    ...cardsIconsAndHeight,
    ...dimensions
  }

  const { cardsIcon, cardComponentHeight, totalCardWidth, secondRowWidth } = cardsData

  if (cards[0]?.length <= 0) {
    if (noCardVisible) {
      const backCardsWidth = 92
      const backCards = renderBackCards(cardWidth, cardHeight, cardOverlapLeftMargin, backCardType, cardDeckAlignment, holeCards)
      return <View style={[styles.CardsContainer, { height: cardComponentHeight, width: backCardsWidth }, style]}>{backCards}</View>
    } else {
      return (
        <View style={[styles.OverlapCardHolderContainer, { height: cardHeight }]}>
          <Text style={styles.NoCardText}> </Text>
        </View>
      )
    }
  }

  return (
    <View
      style={[
        styles.CardsContainer,
        {
          height: cardsIcon[1]?.length ? 1.5 * cardComponentHeight : cardComponentHeight,
          marginBottom: cardsIcon[1]?.length && -cardComponentHeight * 0.7,
          width: totalCardWidth
        },
        style
      ]}
    >
      {cardsIcon?.[0]}
      <View style={[{ width: secondRowWidth }, styles.secondRowCard]}>{cardsIcon?.[1]}</View>
      <View style={[{ width: secondRowWidth }, styles.secondRowCard]}>{cardsIcon?.[2]}</View>
    </View>
  )
}
