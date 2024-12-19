import React from 'react'
import { View, Text } from 'react-native'
import { IconCard } from '../icon-card'
import { makeStyles } from './custom-info-box.style'
import { CustomImage } from '../custom-image'
import { getImage } from '@poker-shots/assets'

interface InfoBoxProps {
  infoBoxTitle: string
  infoBoxValue: string
  infoBoxChipContent?: string
  isTopHand?: boolean
  height: number
  width: string | number
  backgroundColor: string
  isDecorator: boolean
}

const CARD_WIDTH = 26
const CARD_HEIGHT = (86 / 58) * CARD_WIDTH
export const CustomInfoBox: React.FC<InfoBoxProps> = (props) => {
  const {
    infoBoxTitle = '',
    infoBoxValue = '',
    infoBoxChipContent = '',
    isTopHand = false,
    height,
    width,
    backgroundColor,
    isDecorator = false
  } = props
  const styles = makeStyles({
    height,
    width,
    backgroundColor,
    CARD_HEIGHT,
    CARD_WIDTH
  })
  const cards: Array<any> = []
  const overlap = true

  // TODO: Move to utils
  const formatCards = (cards) => {
    const mapping = {
      CLUB: 'C',
      DIAMOND: 'D',
      HEART: 'H',
      SPADE: 'S'
    }
    return cards?.map(card => card?.split?.('_')?.[1] + mapping[card?.split?.('_')?.[0]]) || []
  }

  const renderDeck = () => {
    const renderCards: any = formatCards(infoBoxValue?.player_cards)
    const marginRight = overlap ? 0 : 3
    for (let i = 0; i < renderCards.length; i++) {
      const left = overlap ? -2 * i * 3 : 0
      cards.push(
        <IconCard deckType={'classic'} key={`key${i}`} cardType={renderCards[i]} style={[styles.CardIcon, { marginRight, left }]} />
      )
    }
    return <View style={styles.Cards}>{cards}</View>
  }

  return (
    <View style={styles.InfoBox}>
      <View style={styles.Content}>
        <Text style={styles.Title}>{infoBoxTitle}</Text>
        {!!infoBoxChipContent && (
          <View style={styles.Chip}>
            <Text style={styles.ChipText}>{infoBoxChipContent}</Text>
          </View>
        )}
      </View>
      <View style={styles.Content}>
          {isTopHand ? renderDeck() : <Text style={styles.Value}>{infoBoxValue || ''}</Text>}
          {isDecorator && <CustomImage source={getImage('info_box_decorator')} style={styles.InfoBoxDecorator} />}
      </View>
    </View>
  )
}
