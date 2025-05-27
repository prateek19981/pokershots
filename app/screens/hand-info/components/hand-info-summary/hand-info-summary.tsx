import React, { JSX, useRef, memo } from 'react'
import { ScrollView, View, Text } from 'react-native'
import { CustomTouchableOpacity, DoubleDeckerCard, OverlapCardHolder, Tags, TagsDetailsItem } from '@poker-shots/components'
import { colors } from '@poker-shots/theme'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { getFormattedGameBalance, transformCardMapping } from '@poker-shots/utils'

import { makeStyles } from './hand-info-summary.styles'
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
  player_cards,
  player_position,
  player_username,
  player_user_id,
  player_win_type,
  player_won_amount,
  rit = false,
  lastItem = false,
  isMuckEnabled = false,
  big_blind,
  no_of_hole_cards
}): JSX.Element => {
  const isWinning = player_won_amount > 0
  const isFolded = Array.isArray(player_cards) ? player_cards.includes('folded') : false
  const playerCards = transformCardMapping(player_cards)
  const holeCards = no_of_hole_cards

  const styles = makeStyles(rit)

  // const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const currentTheme = { backCardType: 'classic', backgroundType: 'classic', frontCardType: 'classic' }
  const { frontCardType, backCardType } = currentTheme

  const getWinType = (): string => {
    if (player_win_type) {
      return player_win_type && isFolded && isMuckEnabled ? 'Muck' : player_win_type
    } else {
      if (+player_won_amount < 0 && !isFolded) {
        return 'Fold'
      } else {
        return +player_won_amount > 0 ? '' : isFolded ? 'Fold' : isMuckEnabled ? 'Muck' : ''
      }
    }
  }

  const action = getWinType()
  const { backgroundColor, color, width } = actionThemeColor(action)

  return (
    <View style={[lastItem ? styles.CardContainerLastItem : styles.CardContainer, rit && { ...styles.RITCard }]}>
      <View style={styles.HeaderContainer}>
        <View>
          <View style={styles.ActionSplashContainer}>
            <View style={styles.ActionTextContainer}>
              <Text style={styles.ActionText}>{player_position}</Text>
            </View>
          </View>
          <CustomTouchableOpacity disabled={!(player_user_id && player_username)}>
            <Text style={styles.HeaderText}>{player_username}</Text>
          </CustomTouchableOpacity>
        </View>
        <View style={styles.AmountWinContainer}>
          <View style={[styles.PositionTextContainer, { width, backgroundColor }]}>
            <Text style={[styles.PositionText, { color }]}>{action}</Text>
          </View>
          <View style={styles.AmountTextContainer}>
            <Text style={[styles.AmountText, !isWinning && styles.AmountTextLoss]}>
              {convertNumberToCommasKLC(player_won_amount, true)}
              <Text style={[styles.BbInfoText, !isWinning && styles.BbInfoTextLoss]}>
                {big_blind ? `(${getFormattedGameBalance(player_won_amount, big_blind, true)})` : ''}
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
          holeCards={holeCards}
        />
      </View>
      {/* Add this line to create the border with padding - only for non-last items */}
      {!lastItem && <View style={styles.CardContainerBorder} />}
    </View>
  )
}

interface SummaryProps {
  handInfoDetails: any
  tagsDetails?: Array<TagsDetailsItem>
  displayTags?: boolean
}

const arePropsEqual = (prevProps: SummaryProps, nextProps: SummaryProps) =>
  prevProps.handInfoDetails === nextProps.handInfoDetails &&
  prevProps.tagsDetails === nextProps.tagsDetails &&
  prevProps.displayTags === nextProps.displayTags

export const HandInfoSummary = memo((props: SummaryProps) => {
  const isSummaryScreen = true
  const { tagsDetails = [], handInfoDetails, displayTags = true } = props

  const containerStyle = {}

  const { big_blind, community_cards, community_cards_rit, rit_game, total_pot, summary } = handInfoDetails || {}

  const communityCards = transformCardMapping(community_cards)
  const CommunityCardsRit = transformCardMapping(community_cards_rit)

  const styles = makeStyles(rit_game === 1)

  const currentTheme = { backCardType: 'classic', backgroundType: 'classic', frontCardType: 'classic' }

  const { frontCardType, backCardType } = currentTheme

  const renderItem = useRef(({ item, index }) => {
    const lastItemIndex = summary?.length - 1 === index
    return <HandRecord key={index} {...item} big_blind={big_blind} lastItem={lastItemIndex} rit={rit_game} />
  }).current

  const TopContainer = (): JSX.Element => (
    <View style={styles.SummaryCardHeader}>
      <Text style={styles.SummaryCardTitle}>{displayTags ? 'Community Cards' : 'Overview'}</Text>
      <OverlapCardHolder
        cards={[communityCards, CommunityCardsRit]}
        style={styles.OverviewHeaderCard}
        cardHeight={30}
        cardWidth={20}
        cardOverlapLeftMargin={18}
        frontCardType={frontCardType}
        backCardType={backCardType}
      />
    </View>
  )

  const MainContainer = (): JSX.Element => (
    <View>
      <View style={[styles.TotalPotContainer, { borderBottomWidth: summary?.length ? 0.5 : 0 }]}>
        <Text style={styles.TotalPotText}>Total Pot</Text>
        <View style={styles.TotalPotValueContainer}>
          {/* {isBombPot ? <CustomImage source={getImage('bomb_pot_bomb_icon')} contentFit={'contain'} style={styles.BombPotIcon} /> : null} */}
          <Text style={styles.TotalPotValue}>
            {convertNumberToCommasKLC(total_pot, true, false)} ({getFormattedGameBalance(total_pot, big_blind, true)})
          </Text>
        </View>
      </View>
      {summary?.map((item: ObjectType, index: number) => renderItem({ item, index }))}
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
      {displayTags ? (
        <View style={styles.TagsParentContainer}>
          <Tags tagsDetails={tagsDetails} containerStyle={styles.TagsConatainer} />
        </View>
      ) : null}
      <ScrollView contentContainerStyle={[styles.FullFlex, containerStyle, displayTags && styles.SpaceStyle]} style={styles.Container}>
        {doubleDeckerCardComponent}
      </ScrollView>
    </>
  ) : (
    <View>{doubleDeckerCardComponent}</View>
  )
}, arePropsEqual)
