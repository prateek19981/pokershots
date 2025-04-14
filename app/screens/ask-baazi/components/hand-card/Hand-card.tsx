import React, { JSX } from 'react'
import { View, Text } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import * as Clipboard from 'expo-clipboard'

import { styles } from './hand-card.styles'
import { colors } from '@poker-shots/theme'
import { CardType, getImage } from '@poker-shots/assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { getMaskedHandId } from './hand-card.helpers'

import { CustomImage } from '../../../../components/custom-image'
import { CustomTouchableOpacity } from '../../../../components/custom-touchable-opacity'
import { OverlapCardHolder } from '../../../../components/overlap-card-holder'
import { DoubleDeckerCard } from '../../../../components/double-decker-card'

const copyHandIdToClipboard = async (handId: string) => {
  Clipboard.setStringAsync(handId)
}

const CARD_DIMENSIONS = {
  cardHeight: 30,
  cardWidth: 20,
  overlapMargin: 20
}

interface HandCardProps {
  data: {
    sessionId?: string
    is_tournament?: boolean
    handId: string
    startDateTime: string
    playerCards: CardType[]
    tableCards: CardType[]
    tableRitCards: CardType[]
    doubleBoardCards: CardType[]
    winLoss: string
    bigBlind: number
    splashAmount: number
    megaSplashDropped: boolean
    bombAnte: number
    isBombPot: boolean
    isHandTagged: boolean
    profit_loss_bb?: number
  }
  isInBottomSheet?:  boolean
  onChatItemClick?: () => void
}

export const HandCard = ({ data, onChatItemClick, isInBottomSheet }: HandCardProps): JSX.Element => {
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
    isBombPot,
    profit_loss_bb
  } = data

  const isWinning = +winLoss > 0
  const isWinningAmountZero = +winLoss === 0

  const maskedHandId = getMaskedHandId(handId)
  const primaryColor = isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redD5
  const secondaryColor = isWinningAmountZero ? colors.palette.gold32 : isWinning ? colors.palette.green16 : colors.palette.red1606

  const IconComponent = (): JSX.Element => {
    const iconName = isWinning ? 'session_listing_profit' : 'session_listing_loss'

    if (isWinningAmountZero) {
      return (
        <View style={styles.FlexContainerBetween}>
          <CustomImage source={getImage(iconName)} resizeMode="contain" style={styles.AmountSectionIcon} />
        </View>
      )
    }

    return (
      <CustomImage
        source={getImage(iconName)}
        resizeMode="contain"
        style={styles.AmountSectionIcon}
      />
    )
  }

  const HeaderComponent = (): JSX.Element | null => {
    if (!splashAmount && !isBombPot) return null

    return (
      <View style={styles.HeaderContainer}>
        {isBombPot && (
          <View style={styles.SplashContainer}>
            <Text style={styles.SplashText}>BOMB POT: </Text>
            <Text style={styles.SplashAmount}>{`${bombAnte / bigBlind}BB Ante`}</Text>
          </View>
        )}
        {splashAmount > 0 && (
          <View style={styles.SplashContainer}>
            <Text style={styles.SplashText}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH: `}</Text>
            <Text style={styles.SplashAmount}>
              {convertNumberToCommasKLC(splashAmount, true, false)}
            </Text>
          </View>
        )}
      </View>
    )
  }

  const MainInfoComponent = (): JSX.Element => (
    <View>
      <View style={styles.FlexContainerBetween}>
        <View style={styles.IconContainer}>
          <Text style={styles.HandId}>Hand Id: {maskedHandId}</Text>
          <CustomTouchableOpacity onPress={() => copyHandIdToClipboard(handId)}>
            <CustomImage source={getImage('copy_icon')} style={styles.copyIcon} />
          </CustomTouchableOpacity>
        </View>
        <View style={styles.DateContainer}>
          <Text style={styles.Date}>{startDateTime}</Text>
        </View>
      </View>

      <View style={styles.DividerContainer}>
        <View style={styles.DashedDivider} />
      </View>

      <View style={styles.FlexCardsContainer}>
        {/* My Cards */}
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

        {/* Divider */}
        <LinearGradient
          colors={[colors.palette.grey06, colors.palette.grey524, colors.palette.grey06]}
          style={styles.GradientLine}
        />

        {/* Board Cards */}
        <View style={[styles.CardsView, (doubleBoardCards.length || tableRitCards.length) ? styles.DoubleCardsView : null]}>
          <View style={{
            width: tableCards.length
              ? tableCards.length * CARD_DIMENSIONS.cardWidth
              : 5 * CARD_DIMENSIONS.cardWidth
          }}>
            <OverlapCardHolder
              cards={[tableCards, doubleBoardCards.length ? doubleBoardCards : tableRitCards]}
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
        {/* Left */}
        <View style={styles.FooterContainer}>
          <View style={[styles.IconContainer, { backgroundColor: secondaryColor }]}>
            <IconComponent />
          </View>
          <Text style={styles.Information}>Profit/Loss</Text>
        </View>

        {/* Right */}
        <View style={styles.InformationWrapper}>
          <Text style={[styles.Information, { color: primaryColor }]}>
            {convertNumberToCommasKLC(winLoss, true)}
          </Text>
          {profit_loss_bb !== undefined && (
            <Text style={[styles.SubInformation, { color: primaryColor }]}>
              {`(${profit_loss_bb}BB)`}
            </Text>
          )}
        </View>
      </View>
    </View>
  )

  return (
    <View style={styles.doubleDeckerCardParentContainer}>
      <View style={isInBottomSheet ? styles.fullWidth : styles.reducedWidth }>
        <DoubleDeckerCard
          topContainerComponent={<HeaderComponent />}
          mainInfoComponent={<MainInfoComponent />}
          customStyles={styles.CustomStyles}
          mainInfoStyles={styles.MainInfo}
          onPress={onChatItemClick ? () => onChatItemClick(data) : () => {}}
        />
      </View>
    </View>
  )
}
