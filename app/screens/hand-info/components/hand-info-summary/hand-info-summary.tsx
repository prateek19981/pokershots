import React, { JSX, useRef } from 'react'
import { ScrollView, StyleProp, ViewStyle, View, Text, TouchableOpacity } from 'react-native'
import { CustomImage, DoubleDeckerCard, OverlapCardHolder, Tags, TagsDetailsItem } from '@poker-shots/components'
import { Icon } from '@baazi-games/rn-icomoon'
import { colors } from '@poker-shots/theme'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { groupBy } from '@poker-shots/utils'
import { getFormattedGameBalance } from '@poker-shots/utils'

import { styles } from './hand-info-summary.styles'
import { CardType, getImage } from '@poker-shots/assets'
import { ThemeColor } from '../hand-info-details/hand-info-details.props'

const actionThemeColor = (action: string): ThemeColor => {
  switch (action) {
    case 'Fold':
    case 'FOLD':
      return { backgroundColor: colors.palette.green366, color: colors.palette.white, width: 48 }
    case 'Muck':
      return { backgroundColor: colors.palette.orangeC2, color: colors.palette.white, width: 48 }
    default:
      return { color: colors.palette.orange }
  }
}

const HandRecord = ({
  playerCards,
  position,
  username,
  userId,
  winLoss,
  winType,
  isMuckEnabled,
  rit = false,
  lastItem = false,
  bigBlind,
  splashAmount,
  megaSplashDropped,
  splashPotAmount
}): JSX.Element => {
  const isWinning = winLoss > 0
  const isFolded = Array.isArray(playerCards) ? playerCards.includes('folded') : false

  //   const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const currentTheme = { backCardType: 'classic', backgroundType: 'classic', frontCardType: 'classic' }
  const { frontCardType, backCardType } = currentTheme

  const getWinType = (): string => {
    if (winType) {
      return winType && isFolded && isMuckEnabled ? 'Muck' : winType
    } else {
      if (+winLoss < 0 && !isFolded) {
        return 'Fold'
      } else {
        return +winLoss > 0 ? '' : isFolded ? 'Fold' : isMuckEnabled ? 'Muck' : ''
      }
    }
  }

  const action = getWinType()
  const { backgroundColor, color, width } = actionThemeColor(action)

  const handlePlayerInfo = (): void => {
    // if (Device.isFull) {
    //   navigation.navigate('DrawerMyCareer', { userId, userName: username, from: 'DrawerHandHistoryItemModalSummary' })
    // } else {
    //   store.AppBannersStore.showBanner(true)
    // }
  }

  return (
    <View style={[lastItem ? styles.CardContainerLastItem : styles.CardContainer, rit && { ...styles.RITCard }]}>
      <View style={styles.HeaderContainer}>
        <View>
          <View style={styles.ActionSplashContainer}>
            <View style={styles.ActionTextContainer}>
              <Text style={styles.ActionText}>{position}</Text>
            </View>
            {splashAmount ? (
              <View style={styles.SplashTextHeaderContainer}>
                <Text ellipsizeMode={'tail'} style={styles.SplashTextHeader}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH`}</Text>
              </View>
            ) : (
              <></>
            )}
          </View>
          <TouchableOpacity disabled={!(userId && username)} onPress={handlePlayerInfo}>
            <Text style={styles.HeaderText}>{username}</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.AmountWinContainer}>
          <View style={[styles.PositionTextContainer, { width, backgroundColor }]}>
            <Text style={[styles.PositionText, { color }]}>{action}</Text>
          </View>
          <View style={styles.AmountTextContainer}>
            <Text style={[styles.AmountText, !isWinning && styles.AmountTextLoss]}>
              {convertNumberToCommasKLC(winLoss, true)}
              <Text style={[styles.BbInfoText, !isWinning && styles.BbInfoTextLoss]}>
                {bigBlind ? `(${getFormattedGameBalance(winLoss, bigBlind, true)})` : ''}
              </Text>
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.BodyContainer}>
        <OverlapCardHolder
          cards={[playerCards]}
          style={styles.OverviewPlayerCard}
          cardHeight={30}
          cardWidth={20}
          cardOverlapLeftMargin={18}
          isBoardCard={false}
          frontCardType={frontCardType}
          backCardType={backCardType}
        />
        {splashAmount ? (
          <View style={styles.UserSplashContainer}>
            <View style={styles.UserSplashAmountContainer}>
              <Text ellipsizeMode={'tail'} style={styles.SplashAmountValue}>
                {convertNumberToCommasKLC(splashAmount, true, false)}
              </Text>
              <Text ellipsizeMode={'tail'} style={styles.SplashAmountLabel}>{`${megaSplashDropped ? 'Mega ' : ''}Splash`}</Text>
            </View>
            <View style={styles.AddIcon}>
              <Icon color={colors.palette.gre7A7} name={'addition'} size={12} />
            </View>

            <View style={styles.UserSplashAmountContainer}>
              <Text ellipsizeMode={'tail'} style={styles.SplashAmountValue}>
                {convertNumberToCommasKLC(splashPotAmount, true, false)}
              </Text>
              <Text ellipsizeMode={'tail'} style={styles.SplashAmountLabel}>
                Pot
              </Text>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  )
}

interface SummaryProps {
  sessionData: {
    gameName: string
  }
  handData: {
    bigBlind: number
    handId: number | string
    tableCards: CardType[]
    tableRitCards: CardType[]
    tableRit: boolean
    isBombPot: boolean
    doubleBoardCards: CardType[]
    isDoubleBoard: boolean
  }
  miniGamesTypeId: number
  tableId: number
  containerStyle?: StyleProp<ViewStyle>
  isSummaryScreen?: boolean
  tagsDetails?: Array<TagsDetailsItem>
}

export const HandInfoSummary = (props: SummaryProps) => {
  //   const { sessionData, handData, miniGamesTypeId, tableId, containerStyle, isSummaryScreen = true } = props
  const { isSummaryScreen = true, tagsDetails } = props

  const handData = {
    blinds: '0.50/1.00',
    bigBlind: 1.0,
    smallBlind: '0.50',
    ante: '0',
    handId: '168707643',
    startDateTime: '2024-11-27 13:23:41',
    tableRit: false,
    winLoss: '-1',
    playerCards: ['6D', 'AH'],
    tableCards: [],
    tableRitCards: [],
    evUsed: false,
    splashDropped: false,
    megaSplashDropped: false,
    splashAmount: 0,
    isDoubleBoard: false,
    isBombPot: false,
    doubleBoardCards: [],
    bombAnte: 0
  }

  const miniGamesTypeId = 1

  const tableId = 1888219

  const containerStyle = {}

  const { bigBlind, handId, tableCards, tableRitCards, tableRit, isBombPot, doubleBoardCards, isDoubleBoard } = handData
  //   const summaryData = store.GamingHistoryStore.handsData[handId]?.summaryList || []
  const summaryData = [
    {
      userId: 4330577,
      username: 'exaltedStrength',
      position: 'BTN',
      winType: null,
      winLoss: '-0.5',
      isMuckEnabled: false,
      round: 1,
      playerCards: ['6D', 'AH'],
      startingChips: 14,
      seatId: 1,
      evUsed: false,
      evProfitLoss: 0,
      potAmount: 0,
      equityPercentage: 0,
      evRoundName: null,
      amountWon: null,
      fees: null,
      megaSplashDropped: false,
      splashDropped: false,
      splashAmount: 0,
      splashPotAmount: -0.5
    },
    {
      userId: 4043637,
      username: 'Abhi2khicuxu',
      position: 'BB',
      winType: null,
      winLoss: '-0.08',
      isMuckEnabled: false,
      round: 1,
      playerCards: ['folded', 'folded'],
      startingChips: 10,
      seatId: 6,
      evUsed: false,
      evProfitLoss: 0,
      potAmount: 0,
      equityPercentage: 0,
      evRoundName: null,
      amountWon: null,
      fees: null,
      megaSplashDropped: false,
      splashDropped: false,
      splashAmount: 0,
      splashPotAmount: -0.08
    }
  ]
  //   const totalPotAmount = store.GamingHistoryStore.handsData[handId]?.totalPotAmount || 0
  const totalPotAmount = 1

  //   const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const currentTheme = { backCardType: 'classic', backgroundType: 'classic', frontCardType: 'classic' }

  const { frontCardType, backCardType } = currentTheme

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userHands: any = groupBy(summaryData, 'username')
  const ritUsers: Array<ObjectType> = []

  if (tableRit || isDoubleBoard) {
    Object.keys(userHands).forEach((userHand) => {
      const winLossRoundOne = parseFloat(userHands[userHand][0]?.winLoss) || 0
      const winLossRoundTwo = parseFloat(userHands[userHand][1]?.winLoss) || 0

      const pushed: ObjectType = {
        ...userHands[userHand][0],
        winType: userHands[userHand][0]?.winType
          ? `${userHands[userHand][0]?.winType || ''}, ${userHands[userHand][1]?.winType || ''}`
          : '',
        winLoss: (winLossRoundOne + winLossRoundTwo).toString()
      }
      ritUsers.push(pushed)
    })
  }

  const summaryDataToRender = tableRit || isDoubleBoard ? ritUsers : summaryData

  const renderItem = useRef(({ item, index }) => {
    const lastItemIndex = summaryDataToRender.length - 1 === index
    return <HandRecord key={index} {...item} bigBlind={bigBlind} lastItem={lastItemIndex} rit={tableRit} />
  }).current

  const TopContainer = (): JSX.Element => (
    <View style={styles.SummaryCardHeader}>
      <Text style={styles.SummaryCardTitle}>{isSummaryScreen ? 'Board Cards' : 'Overview'}</Text>
      <OverlapCardHolder
        cards={[tableCards, doubleBoardCards.length ? doubleBoardCards : tableRitCards]}
        style={styles.OverviewHeaderCard}
        cardHeight={30}
        cardWidth={20}
        cardOverlapLeftMargin={18}
        isBoardCard={true}
        isDoubleBoard={doubleBoardCards.length > 0}
        frontCardType={frontCardType}
        backCardType={backCardType}
      />
    </View>
  )

  const MainContainer = (): JSX.Element => (
    <View>
      <View style={styles.TotalPotContainer}>
        <Text style={styles.TotalPotText}>Total Pot</Text>
        <View style={styles.TotalPotValueContainer}>
          {isBombPot ? <CustomImage source={getImage('bomb_pot_bomb_icon')} contentFit={'contain'} style={styles.BombPotIcon} /> : null}
          <Text style={styles.TotalPotValue}>
            {convertNumberToCommasKLC(totalPotAmount, true, false)} ({getFormattedGameBalance(totalPotAmount, bigBlind, true)})
          </Text>
        </View>
      </View>
      {summaryDataToRender.map((item: ObjectType, index: number) => renderItem({ item, index }))}
    </View>
  )

  const doubleDeckerCardComponent = (
    <View>
      <DoubleDeckerCard
        topContainerComponent={<TopContainer />}
        mainInfoComponent={<MainContainer />}
        mainInfoStyles={styles.SummaryMainContainer}
      />
    </View>
  )

  return isSummaryScreen ? (
    <>
      {tagsDetails && tagsDetails.length > 0 ? (
        <View style={styles.TagsParentContainer}>
          <Tags tagsDetails={tagsDetails} containerStyle={styles.TagsConatainer} />
        </View>
      ) : null}
      <ScrollView contentContainerStyle={[styles.FullFlex, containerStyle]} style={styles.Container}>
        {doubleDeckerCardComponent}
      </ScrollView>
    </>
  ) : (
    <View>{doubleDeckerCardComponent}</View>
  )
}
