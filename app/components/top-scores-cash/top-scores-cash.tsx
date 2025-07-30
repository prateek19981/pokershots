import { CustomFastText, CustomFlashList, CustomImage, CustomShadowedView } from '@poker-shots/components'
import { LoadProgress } from '../load-progress'
import { GameVariantColorPresets, GameVariants } from '../../constants/game.constants'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate } from '@baazi-games/js-common-utils'
import React, { FC, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Text, View } from 'react-native'

import { IconCard } from '../icon-card'
import { ITEM_HEIGHT, styles } from './top-scores-cash.styles'
import { CareerDataProps, TopScoresCash as ITopScoresCash } from '@poker-shots/utils'
import { getImage } from '@poker-shots/assets'

const valueMap: { [key: string]: string } = {
  '1': 'A',
  '11': 'J',
  '12': 'Q',
  '13': 'K'
}

interface ITopScoresCashProps {
  data: CareerDataProps
}

const Loader: FC = () => <LoadProgress visible={true} />

interface IHoleCards {
  holeCards: any
  overlap: boolean
  cardType: 'HOLE' | 'FLOP' | 'TURN' | 'RIVER'
}

const HoleCards: FC<IHoleCards> = (props) => {
  const { holeCards, overlap = true, cardType = '' } = props
  const cards: Array<any> = []
  if (cardType === 'HOLE' || !holeCards.isRIT) {
    const renderCards = holeCards.data[0]
    const marginRight = overlap ? 0 : 3
    for (let i = 0; i < renderCards.length; i++) {
      const left = overlap ? -i * 3 : 0
      cards.push(
        <IconCard deckType={'bigFoot'} key={`key${i}`} cardType={renderCards[i]} style={[styles.cardIcon, { marginRight, left }]} />
      )
    }
    return <View style={styles.HoleCardsContainer}>{cards}</View>
  } else {
    if (holeCards.isRIT) {
      const [renderCardsFirstRow, renderCardsSecondRow] = holeCards.data || []
      const marginRight = overlap ? 0 : 3
      for (let i = 0; i < renderCardsFirstRow.length; i++) {
        const left = overlap ? -i * 3 : 0
        cards.push(
          <View key={`key-rit-${i}`} style={styles.cardIconRitContainer}>
            <IconCard
              deckType={'bigFoot'}
              key={`key-rit-first-${i}`}
              cardType={renderCardsFirstRow[i]}
              style={[styles.cardIcon, { marginRight, left }]}
            />
            <IconCard
              deckType={'bigFoot'}
              key={`key-rit-second-${i}`}
              cardType={renderCardsSecondRow[i]}
              style={[styles.cardIconRIT, { marginRight, left }]}
            />
          </View>
        )
      }
      return <View style={styles.HoleCardsContainer}>{cards}</View>
    } else {
      return null
    }
  }
}

const getContentValue = (smallBlind: number, bigBlind: number): string => {
  if (smallBlind && bigBlind) {
    return `${convertNumberToCommasKLC(smallBlind, true, false, false, false)}/${convertNumberToCommasKLC(
      bigBlind,
      true,
      false,
      false,
      false
    )}`
  } else {
    return ''
  }
}

const TopScoresCashComponent: React.FunctionComponent<ITopScoresCashProps> = (props) => {
  const { data } = props

  const formattedData = useMemo(
    () =>
      data?.top_scores_cash?.map((item: ITopScoresCash) => ({
        bigBlind: item.big_blind,
        date: item.created_at,
        isRIT: item.is_rit_game,
        playerCards: item.player_cards.split(',').map((card) => {
          const [suit, value] = card.split('_')
          const mappedValue = valueMap[value] || value.toUpperCase()
          return `${mappedValue}${suit[0].toUpperCase()}`
        }),
        tableCards: item.community_cards.map((card) => {
          const [suit, value] = card.split('_')
          const mappedValue = valueMap[value] || value.toUpperCase()
          return `${mappedValue}${suit[0].toUpperCase()}`
        }),
        tableCardsRIT: item.community_cards_rit.map((card) => {
          const [suit, value] = card.split('_')
          const mappedValue = valueMap[value] || value.toUpperCase()
          return `${mappedValue}${suit[0].toUpperCase()}`
        }),
        tableCardsRIT2: item?.community_cards_rit2.map((card) => {
          const [suit, value] = card.split('_')
          const mappedValue = valueMap[value] || value.toUpperCase()
          return `${mappedValue}${suit[0].toUpperCase()}`
        }),
        win: item.win,
        winResultType: item.win_type_rit || [],
        winType: item.win_type || ''
      })),
    [data, valueMap]
  )

  const [isCareerDataLoading, setIsCareerDataLoading] = useState<boolean>(true)

  const getCareerStats = useRef(() => {
    setIsCareerDataLoading(false)
  }).current

  useEffect(() => {
    getCareerStats()
  }, [])

  const renderItem = useCallback(({ item }) => {
    const isRIT = item.isRIT
    const playerCards = {
      isRIT,
      data: [item.playerCards]
    }
    const tableCards = item.tableCards
    const tableCardsRIT = item.tableCardsRIT
    const plusSign = item.win >= 0 ? '+' : ''
    const flop = {
      isRIT: isRIT && tableCards[0] !== tableCardsRIT[0],
      data: [
        [tableCards[0] || 'card_back', tableCards[1] || 'card_back', tableCards[2] || 'card_back'],
        [tableCardsRIT[0] || 'card_back', tableCardsRIT[1] || 'card_back', tableCardsRIT[2] || 'card_back']
      ]
    }
    const turn = {
      isRIT: isRIT && tableCards[3] !== tableCardsRIT[3],
      data: [[tableCards[3] || 'card_back'], [tableCardsRIT[3] || 'card_back']]
    }
    const river = {
      isRIT: isRIT && tableCards[4] !== tableCardsRIT[4],
      data: [[tableCards[4] || 'card_back'], [tableCardsRIT[4] || 'card_back']]
    }

    let smallBlind = Number(item.bigBlind) / 2
    if (Number(item.bigBlind) === 5) {
      smallBlind = 2
    } else if (Number(item.bigBlind) === 25) {
      smallBlind = 10
    }

    let miniGamesTypeId = 1
    if (item.playerCards.length === 4) {
      miniGamesTypeId = 2
    } else if (item.playerCards.length === 5) {
      miniGamesTypeId = 17
    } else if (item.playerCards.length === 6) {
      miniGamesTypeId = 20
    } else if (item.playerCards.length === 3) {
      miniGamesTypeId = 21
    }

    return (
      <CustomShadowedView style={styles.ListItemContainer}>
        <View style={styles.AmountBlindContainer}>
          <View style={styles.WinAmountContainer}>
            <CustomFastText style={[styles.WinAmountText, item.win < 0 && styles.LossAmountText]}>{`${plusSign}${convertNumberToCommasKLC(
              item.win,
              true,
              false,
              false,
              false
            )}`}</CustomFastText>
            <CustomFastText style={styles.LabelText}>Winnings</CustomFastText>
          </View>
          <View style={styles.BlindsContainer}>
            <View style={styles.BlindIconValueContainer}>
              <CustomImage source={getImage('session_listing_games_chip')} style={styles.BlindIcon} />
              <CustomFastText style={styles.BlindAmountText}>{getContentValue(Number(smallBlind), Number(item.bigBlind))}</CustomFastText>
            </View>
            <CustomFastText style={[styles.LabelText, styles.BlindsLabelText]}>Blinds</CustomFastText>
          </View>
        </View>
        <View style={styles.CardsContainer}>
          <View style={styles.SelfCardsContainer}>
            <CustomFastText style={[styles.LabelText, styles.LabelTextCards]}>Hole Cards</CustomFastText>
            <HoleCards cardType={'HOLE'} overlap={true} holeCards={playerCards} />
          </View>
          <View style={styles.CommunityCardsContainer}>
            <View style={styles.FlopContainer}>
              <CustomFastText style={[styles.LabelText, styles.LabelTextCards]}>Flop</CustomFastText>
              <HoleCards cardType={'FLOP'} overlap={false} holeCards={flop} />
            </View>
            <View style={styles.TurnContainer}>
              <CustomFastText style={[styles.LabelText, styles.LabelTextCards]}>Turn</CustomFastText>
              <HoleCards cardType={'TURN'} overlap={false} holeCards={turn} />
            </View>
            <View style={styles.RiverContainer}>
              <CustomFastText style={[styles.LabelText, styles.LabelTextCards]}>River</CustomFastText>
              <HoleCards cardType={'RIVER'} overlap={false} holeCards={river} />
            </View>
          </View>
        </View>
        <View style={styles.DateContainer}>
          <CustomFastText style={styles.Date}>{formatDate(item.date, DATE_FORMAT.Do_MMM_YYYY)}</CustomFastText>
        </View>
        <View style={[styles.GameTypeBadge, GameVariantColorPresets[miniGamesTypeId]]}>
          <CustomFastText style={styles.GameTypeBadgeText}>
            {GameVariants[miniGamesTypeId] ? GameVariants[miniGamesTypeId].toUpperCase() : GameVariants[1].toUpperCase()}
          </CustomFastText>
        </View>
      </CustomShadowedView>
    )
  }, [])

  return (
    <View style={styles.ScoreContainer}>
      <View style={styles.ScoreTitleContainer}>
        <CustomImage source={getImage('topScoreYellow')} style={styles.ImageIcon} />
        <Text style={styles.ScoreTitle}>
          <Text>Top 5 Hands </Text>
          <CustomFastText style={[styles.ScoreTitle, styles.ScoreSubText]}>(Last 3 Months)</CustomFastText>
        </Text>
      </View>
      {isCareerDataLoading ? (
        <Loader />
      ) : (
        <CustomFlashList
          data={formattedData || []}
          renderItem={renderItem}
          estimatedItemSize={ITEM_HEIGHT}
          keyExtractor={(item) => `${String(item.date)}-${item.bigBlind}-${item.win}-${String(item.playerCards)}`}
          containerStyle={styles.ListContainer}
          contentContainerStyle={styles.FlashListContentContainer}
          emptyListMessage={'No top scores available'}
          emptyListImage={getImage('noLeaderboards')}
        />
      )}
    </View>
  )
}

export const TopScoresCash = memo(TopScoresCashComponent)
