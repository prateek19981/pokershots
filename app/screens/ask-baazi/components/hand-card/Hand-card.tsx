import React, { JSX } from 'react'
import { OverlapCardHolder } from '../../../../components/overlap-card-holder'
import { styles } from './hand-card.styles'
import { colors } from '@poker-shots/theme'
import { CardType, getImage } from '@poker-shots/assets'
import { LinearGradient } from 'expo-linear-gradient'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { VerticalItemInfo } from '../../../../components/vertical-item-info'
import { CustomImage } from '../../../../components/custom-image'
import {  Text, View } from 'react-native'
import { DoubleDeckerCard } from '../../../../components/double-decker-card'
import { CustomTouchableOpacity } from '../../../../components/custom-touchable-opacity'
import * as Clipboard from 'expo-clipboard'
import { getMaskedHandId } from './hand-card.helpers'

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
}

export const HandCard = (props: HandCardProps): JSX.Element => {
  const { data } = props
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

  // const tripleBoardCards: CardType[] = doubleBoardCards.length || tableRitCards.length ? ['5H', 'TC', '2C', '8S', '9H'] : []
  const isWinning = +winLoss > 0
  const isWinningAmountZero = +winLoss === 0

  const IconComponent = ({ isWinningAmountZero, isWinning }: { isWinningAmountZero: boolean; isWinning: boolean }): JSX.Element => {
    if (isWinningAmountZero) {
      const winningStatusIcon = isWinning ? 'session_listing_profit' : 'session_listing_loss'
      return (
        <View style={styles.FlexContainerBetween}>
          <CustomImage source={getImage(winningStatusIcon)} resizeMode="contain" style={styles.AmountSectionIcon} />
        </View>
      )
    }

    return (
      <CustomImage
        source={isWinning ? getImage('session_listing_profit') : getImage('session_listing_loss')}
        resizeMode="contain"
        style={styles.AmountSectionIcon}
      />
    )
  }

  //   const navigateToHandInfo = () => {
  //     if (!isWeb) {
  //       navigation.navigate(ScreensMap.HandInfoScreen.name, { handData: data, selectedGameType })
  //     }
  //     return onHandleHandClick(data)
  //   }

  const MainInfoComponent = (): JSX.Element => {
    const maskedHandId = getMaskedHandId(handId)

    const primaryColor = isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redD5
    const secondaryColor = isWinningAmountZero ? colors.palette.gold32 : isWinning ? colors.palette.green16 : colors.palette.red1606

    return (
      <CustomTouchableOpacity>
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
          {/* My Cards Section */}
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

          {/* Divider Line */}
          <LinearGradient colors={[colors.palette.grey06, colors.palette.grey524, colors.palette.grey06]} style={styles.GradientLine} />

          {/* Board Cards Section */}
          <View style={[styles.CardsView, doubleBoardCards.length || tableRitCards.length ? styles.DoubleCardsView : null]}>
            <View style={{ width: tableCards.length ? tableCards.length * CARD_DIMENSIONS.cardWidth : 5 * CARD_DIMENSIONS.cardWidth }}>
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

          <View style={styles.FooterContainer}>
            <View style={[styles.IconContainer, { backgroundColor: secondaryColor }]}>
              <IconComponent isWinningAmountZero={isWinningAmountZero} isWinning={isWinning} />
            </View>
            <Text style={styles.Information}>
              {'Profit/Loss'}
            </Text>
          </View>
          <View style={styles.InformationWrapper}>
            <Text style={[styles.Information, { color: primaryColor }]}>
              {`${convertNumberToCommasKLC(winLoss, true)}`}
            </Text>
            {(
              <Text style={[styles.SubInformation, { color: primaryColor }]}>
                {' '}
                {`(${profit_loss_bb}BB)`}
              </Text>
            )}
          </View>
        </View>
      </CustomTouchableOpacity>
    )
  }
  const HeaderComponent = (): JSX.Element | null => {
    if (splashAmount || isBombPot) {
      return (
        <View style={styles.HeaderContainer}>
          {isBombPot && (
            <View style={styles.SplashContainer}>
              <Text style={styles.SplashText}>BOMB POT: </Text>
              <Text style={styles.SplashAmount}>{`${bombAnte / bigBlind}BB Ante`}</Text>
            </View>
          )}
          {splashAmount && (
            <View style={styles.SplashContainer}>
              <Text style={styles.SplashText}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH: `}</Text>
              <Text style={styles.SplashAmount}>{convertNumberToCommasKLC(splashAmount, true, false)}</Text>
            </View>
          )}
        </View>
      )
    }
    return null
  }

  return (
    <>
      <DoubleDeckerCard
        topContainerComponent={<HeaderComponent />}
        mainInfoComponent={<MainInfoComponent />}
        customStyles={styles.CustomStyles}
        // onPress={navigateToHandInfo}
        mainInfoStyles={styles.MainInfo}
      />
    </>
  )
}
