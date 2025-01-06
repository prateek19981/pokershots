import React, { JSX, useCallback, useMemo, useRef, useState } from 'react'
import { TouchableOpacity, Text, View, FlatList } from 'react-native'
import { DoubleDeckerCard, FilterComponent, FilterOptions, OverlapCardHolder, Tags, TagsDetailsItem } from '@poker-shots/components'
import { colors } from '@poker-shots/theme'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

import { getFormattedGameBalance } from '@poker-shots/utils'
import { HandInfoSummary } from '../hand-info-summary'

import { styles } from './hand-info-details.styles'
import { ThemeColor, HAND_INFO_FILTER_OPTIONS } from './hand-info-details.props'
import { CardType } from '@poker-shots/assets'

const actionThemeColor = (action: string): ThemeColor => {
  switch (action) {
    case 'CALL':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'RAISE':
      return { backgroundColor: colors.palette.orangeC2, color: colors.palette.white }
    case 'FOLD':
      return { backgroundColor: colors.palette.green366, color: colors.palette.white }
    case 'ALLIN':
      return { backgroundColor: colors.palette.redA9, color: colors.palette.white }
    case 'CHECK':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'SB':
      return { backgroundColor: colors.palette.blueEC9, color: colors.palette.white }
    case 'BB':
      return { backgroundColor: colors.palette.blueEC9, color: colors.palette.white }
    case 'STRADDLE':
      return { backgroundColor: colors.palette.blueEC9, color: colors.palette.white }
    default:
      return { backgroundColor: colors.palette.grey777, color: colors.palette.white }
  }
}

const DetailRow = (props): JSX.Element => {
  const { action, bet, position, username, userId, bigBlind, isLastItem } = props

  const actionText = action?.length < 3 ? action : action?.charAt(0)?.toUpperCase() + action?.slice(1)?.toLowerCase()

  const { backgroundColor, color } = actionThemeColor(action)

  const handlePress = (): void => {
    // if (Device.isFull) {
    //   navigation.navigate('DrawerMyCareer', { userId, userName: username, from: 'DrawerHandHistoryItemModalDetail' })
    // } else {
    //   store.AppBannersStore.showBanner(true)
    // }
  }

  return (
    <View style={[styles.DetailRowContainer, isLastItem && styles.DetailRowLastItem]}>
      <View style={styles.UsernamePositionContainer}>
        <View style={styles.ActionTextContainer}>
          <Text style={styles.ActionText}>{position}</Text>
        </View>
        <TouchableOpacity disabled={!(userId && username)} onPress={handlePress}>
          <Text style={styles.UsernameText} numberOfLines={1}>
            {username}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.UserActionBetContainer}>
        <View style={[styles.UserActionTextContainer, { backgroundColor }]}>
          <Text style={[styles.UserActionText, { color }]}>{actionText?.replace('Allin', 'All In')}</Text>
        </View>
        {bet && Number(bet) > 0
          ? (
            <Text style={styles.ChipText}>
              {convertNumberToCommasKLC(bet, true)} {bigBlind ? `(${getFormattedGameBalance(bet, bigBlind, true)})` : ''}
            </Text>
          )
          : null}
      </View>
    </View>
  )
}

const DetailItem = (props): JSX.Element => {
  const { big_blind, usersAction, tableCards, type, handData } = props
  const { splashAmount, megaSplashDropped, isBombPot, bombAnte, doubleBoardCards } = handData
  const filteredTableCards = tableCards?.filter((card) => card !== 'folded')

  const HeaderComponent = (): JSX.Element => (
    <View style={styles.ItemHeaderContainer}>
      <Text style={styles.ItemHeaderText}>{type}</Text>
      {tableCards?.length && type !== 'Pre-Flop'
        ? (
          <OverlapCardHolder
            cards={[filteredTableCards, doubleBoardCards.slice(0, filteredTableCards.length)]}
            style={styles.OverLapCardContainer}
            cardHeight={30}
            cardWidth={20}
            cardOverlapLeftMargin={18}
            isBoardCard={true}
            noCardVisible={false}
            isDoubleBoard={doubleBoardCards.length}
          />
        )
        : splashAmount || isBombPot
          ? (
            <View style={styles.PreflopHeaderContainer}>
              {splashAmount
                ? (
                  <View style={styles.SplashDetailHeaderContainer}>
                    <Text ellipsizeMode={'tail'} style={styles.SplashType}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH`}</Text>
                    <Text ellipsizeMode={'tail'} style={styles.SplashAmount}>
                      {convertNumberToCommasKLC(splashAmount, false, true)}
                    </Text>
                  </View>
                )
                : null}
              {isBombPot
                ? (
                  <View style={styles.SplashDetailHeaderContainer}>
                    <Text ellipsizeMode={'tail'} style={styles.SplashType}>
                      BOMB POT
                    </Text>
                    <Text ellipsizeMode={'tail'} style={styles.SplashAmount}>{`${bombAnte / big_blind}BB Ante`}</Text>
                  </View>
                )
                : null}
            </View>
          )
          : (
            <></>
          )}
    </View>
  )

  const MainComponent = (): JSX.Element => (
    <>
      {usersAction.length
        ? (
          <View style={styles.ItemBodyContainer}>
            {usersAction?.map((item, index) => (
              <DetailRow key={index} isLastItem={usersAction?.length - 1 === index} {...item} bigBlind={big_blind} />
            ))}
          </View>
        )
        : null}
    </>
  )

  return (
    <DoubleDeckerCard topContainerComponent={<HeaderComponent />} mainInfoComponent={<MainComponent />} customStyles={styles.DetailCard} />
  )
}

interface DetailProps {
  handInfoDetails: any
  tagsDetails?: Array<TagsDetailsItem>
}

export const HandInfoDetails = (props: DetailProps) => {
  //   const { handData, sessionData, miniGamesTypeId, tableId } = props
  const { tagsDetails, handInfoDetails } = props
  // const handData = {
  //   blinds: '0.50/1.00',
  //   bigBlind: 1.0,
  //   smallBlind: '0.50',
  //   ante: '0',
  //   handId: '168707643',
  //   startDateTime: '2024-11-27 13:23:41',
  //   tableRit: false,
  //   winLoss: '-1',
  //   playerCards: ['6D', 'AH'],
  //   tableCards: [],
  //   tableRitCards: [],
  //   evUsed: false,
  //   splashDropped: false,
  //   megaSplashDropped: false,
  //   splashAmount: 0,
  //   isDoubleBoard: false,
  //   isBombPot: false,
  //   doubleBoardCards: [],
  //   bombAnte: 0
  // }
  // const sessionData = {
  //   totalRecords: 1,
  //   blinds: '0.50/1.00',
  //   buyIn: '14.00',
  //   gameType: "Texas Hold'em",
  //   miniGamesTypeId: 1,
  //   startDateTime: '2024-11-27 13:24:10',
  //   winLoss: '-0.50',
  //   hands: [
  //     {
  //       blinds: '0.50/1.00',
  //       bigBlind: 1.0,
  //       smallBlind: '0.50',
  //       ante: '0',
  //       handId: '168707643',
  //       startDateTime: '2024-11-27 13:23:41',
  //       tableRit: false,
  //       winLoss: '-1',
  //       playerCards: ['6D', 'AH'],
  //       tableCards: [],
  //       tableRitCards: [],
  //       evUsed: false,
  //       splashDropped: false,
  //       megaSplashDropped: false,
  //       splashAmount: 0,
  //       isDoubleBoard: false,
  //       isBombPot: false,
  //       doubleBoardCards: [],
  //       bombAnte: 0
  //     }
  //   ],
  //   tourTypeId: 6,
  //   gameName: 'ring',
  //   tableId: 1888219,
  //   bigBlind: 1.0,
  //   smallBlind: '0.50',
  //   tableRit: false,
  //   gameVariant: 'ring',
  //   tournamentId: null
  // }

  // const miniGamesTypeId = 1

  // const tableId = 1888219
  const { big_blind, hand_id } = handInfoDetails

  //   const { flop, preFlop, river, turn, ante } = store.GamingHistoryStore.handsData[handId]?.detailList || {}
  const flop = {
    tableCards: handInfoDetails.details.flop.board_cards,
    usersAction: handInfoDetails.details.flop.actions
  }

  const preFlop = {
    tableCards: handInfoDetails.details.preflop.board_cards,
    usersAction: handInfoDetails.details.preflop.actions
  }

  const river = {
    tableCards: handInfoDetails.details.river.board_cards,
    usersAction: handInfoDetails.details.river.actions
  }

  const turn = {
    tableCards: handInfoDetails.details.turn.board_cards,
    usersAction: handInfoDetails.details.turn.actions
  }
  // const ante = {
  //   tableCards: [],
  //   usersAction: []
  // }
  //   const summaryData = store.GamingHistoryStore.handsData[handId]?.summaryList || []
  // const summaryData = [
  //   {
  //     amountWon: null,
  //     equityPercentage: 0,
  //     evProfitLoss: 0,
  //     evRoundName: null,
  //     evUsed: false,
  //     fees: null,
  //     isMuckEnabled: false,
  //     megaSplashDropped: false,
  //     playerCards: ['6D', 'AH'],
  //     position: 'BTN',
  //     potAmount: 0,
  //     round: 1,
  //     seatId: 1,
  //     splashAmount: 0,
  //     splashDropped: false,
  //     splashPotAmount: -0.5,
  //     startingChips: 14,
  //     userId: 4330577,
  //     username: 'exaltedStrength',
  //     winLoss: '-0.5',
  //     winType: null
  //   },
  //   {
  //     amountWon: null,
  //     equityPercentage: 0,
  //     evProfitLoss: 0,
  //     evRoundName: null,
  //     evUsed: false,
  //     fees: null,
  //     isMuckEnabled: false,
  //     megaSplashDropped: false,
  //     playerCards: ['folded', 'folded'],
  //     position: 'BB',
  //     potAmount: 0,
  //     round: 1,
  //     seatId: 6,
  //     splashAmount: 0,
  //     splashDropped: false,
  //     splashPotAmount: -0.08,
  //     startingChips: 10,
  //     userId: 4043637,
  //     username: 'Abhi2khicuxu',
  //     winLoss: '-0.08',
  //     winType: null
  //   }
  // ]
  // const { evRoundName = null } = summaryData.length > 0 && summaryData[0]

  const flatListRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('')
  const isScrollTriggeredByFilterClick = useRef<boolean | null>(null)

  const [sections, filters] = useMemo(() => {
    const sectionsArr: Array<ObjectType> = []
    const filtersArr: Array<FilterOptions> = []
    if (preFlop?.usersAction?.length) {
      sectionsArr?.push({ key: 'preFlop', data: preFlop, type: 'Pre-Flop' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.preflop)
    }
    if (flop?.usersAction?.length) {
      sectionsArr?.push({ key: 'flop', data: flop, type: 'Flop' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.flop)
    }
    if (turn?.usersAction?.length) {
      sectionsArr?.push({ key: 'turn', data: turn, type: 'Turn' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.turn)
    }
    if (river?.usersAction?.length) {
      sectionsArr?.push({ key: 'river', data: river, type: 'River' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.river)
    }

    sectionsArr.push({ key: 'overview', data: handInfoDetails, type: 'Community Cards' })
    filtersArr.push(HAND_INFO_FILTER_OPTIONS.overview)
    return [sectionsArr, filtersArr]
  }, [flop, preFlop, river, turn])

  const onPressFilter = (filter: string[]): void => {
    const [filterName] = filter
    const index = sections.findIndex((section) => section.key === filterName)
    if (index !== -1 && flatListRef.current) {
      isScrollTriggeredByFilterClick.current = true
      flatListRef?.current?.scrollToIndex({ animated: true, index })
      setActiveFilter(filterName)
      // Resetting the Scroll Trigger once the scroll is done
      setTimeout(() => {
        isScrollTriggeredByFilterClick.current = false
      }, 500)
    }
  }

  const renderItem = ({ item }): JSX.Element | null => {
    if (item?.key === 'overview') {
      return (
        <HandInfoSummary
          // containerStyle={styles.SummaryCardContainer}
          // sessionData={sessionData}
          // handData={handData}
          // miniGamesTypeId={miniGamesTypeId}
          // tableId={tableId}
          // isSummaryScreen={false}
          handInfoDetails={handInfoDetails}
          tagsDetails={tagsDetails}
          displayTags={false}
        />
      )
    } else {
      return item?.data?.usersAction?.length || item?.key === 'preFlop'
        ? (
          <DetailItem handData={handInfoDetails} type={item.type} {...item.data} bigBlind={big_blind} />
        )
        : null
    }
  }

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0 && !isScrollTriggeredByFilterClick.current) {
      const activeItem = viewableItems[0].item
      setActiveFilter(activeItem.key)
    }
  }, [])

  const viewabilityConfig = { itemVisiblePercentThreshold: 100 }
  const viewabilityConfigCallbackPairs = useRef([{ viewabilityConfig, onViewableItemsChanged }])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keyExtractor = useRef((item: any) => item?.key).current

  return (
    <View style={styles.SceneContainer}>
      {tagsDetails && tagsDetails.length > 0
        ? (
          <View style={styles.TagsParentContainer}>
            <Tags tagsDetails={tagsDetails} containerStyle={styles.TagsContainer} />
          </View>
        )
        : null}
      <FilterComponent filterItems={filters} onSelect={onPressFilter} activeFilter={activeFilter} />
      <FlatList
        ref={flatListRef}
        data={sections}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.FullFlex}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}
