import React from 'react'
import { makeStyles } from './winner-bottomsheet.module.styles'
import { ScrollView, Text, View } from 'react-native'
import { transformCardMapping } from '@poker-shots/utils'
import { OverlapCardHolder } from '../../../overlap-card-holder'
import { SVGS } from '@poker-shots/assets'

const CARD_DIMENSIONS = {
  cardHeight: 52,
  cardWidth: 36
}

interface Winner {
  player_username: string
  player_won_amount: number | string
  player_cards: string[]
}

interface WinnersBottomSheetProps {
  isVisible?: boolean
  onClose?: () => void
  winnerArray?: Winner[]
}

export const WinnersBottomSheet: React.FC<WinnersBottomSheetProps> = ({ winnerArray, onClose }) => {
  const formatAmount = (amount) => {
    if (!amount) return '0'
    const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount
    if (numAmount < 100000) {
      return numAmount.toLocaleString('en-IN')
    }
    const formatter = new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0
    })
    return formatter.format(numAmount)
  }

  const styles = makeStyles(false)
  if (!winnerArray || winnerArray.length === 0) return null

  return (
    <>
      <View style={styles.ModalContent}>
        <View style={styles.InnerContainer}>
          <View style={styles.ModalHeader}>
            <Text style={styles.ModalTitle}>Winners</Text>
            <button onClick={onClose} style={styles.closeButton}>
              <SVGS.CancelIcon />
            </button>
          </View>
        </View>
        <View style={styles.ShadowLineBreak} />
        <ScrollView style={styles.ScrollInnerContainer}>
          {winnerArray.map((winner, index) => {
            const transformedCards = transformCardMapping(winner.player_cards)
            const isLastItem = index === winnerArray.length - 1
            const isFirstItem = index === 0

            return (
              <View
                key={index}
                style={[styles.winnerItem, !isLastItem && styles.winnerItemBorder, isFirstItem && styles.winnerItemBorderTop]}
              >
                <View style={styles.winnerInfoContainer}>
                  <View style={{ marginLeft: -20 }}>
                    <Text style={styles.winnerName}>{winner.player_username}</Text>
                    <View style={styles.winnerAmountContainer}>
                      <Text style={styles.winnerAmountTitle}>Won:</Text>
                      <Text style={styles.winnerAmount}>₹{formatAmount(winner.player_won_amount)}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.winnerCards}>
                  {winner.player_cards && winner.player_cards.length > 0 && (
                    <OverlapCardHolder
                      cards={[transformedCards]}
                      cardHeight={CARD_DIMENSIONS.cardHeight}
                      cardWidth={CARD_DIMENSIONS.cardWidth}
                      cardOverlapLeftMargin={winner.player_cards.length <= 2 ? 40 : 19}
                      frontCardType="classic"
                      backCardType="classic"
                    />
                  )}
                </View>
              </View>
            )
          })}
        </ScrollView>
      </View>
    </>
  )
}
