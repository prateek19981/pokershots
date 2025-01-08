import React, { useCallback, JSX, useState, useEffect } from 'react'
import { View } from 'react-native'
import { CustomFlashList, HandListingCard, ScreenHeader } from '@poker-shots/components'
import { Api } from '../../services/api/api'
import { useQueries } from '@tanstack/react-query'
import { useNavigation } from '@react-navigation/native'
import { styles } from './hand-listing.styles'
import { AppConfig } from '@poker-shots/services'

const HAND_SESSION_ITEM_HEIGHT = 178
interface HandData {
  blinds: string
  bigBlind: string
  smallBlind: string
  ante: string
  handId: string
  startDateTime: string
  tableRit: boolean
  winLoss: string
  playerCards: string[]
  tableCards: string[]
  tableRitCards: string[]
  evUsed: boolean
  splashDropped: boolean
  megaSplashDropped: boolean
  splashAmount: number
  isDoubleBoard: boolean
  isBombPot: boolean
  doubleBoardCards: string[]
  bombAnte: number
}

const keyExtractor = (item: { handId: string }): string => item.handId

const handsData: HandData[] = [
  {
    blinds: '50.00/100.00',
    bigBlind: '100.00',
    smallBlind: '50.00',
    ante: '0',
    handId: '16594960',
    startDateTime: '2024-11-26 16:26:19',
    tableRit: false,
    winLoss: '-50',
    playerCards: ['KS', '6H'],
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
  },
  {
    blinds: '50.00/100.00',
    bigBlind: '100.00',
    smallBlind: '50.00',
    ante: '0',
    handId: '16594959',
    startDateTime: '2024-11-26 16:23:16',
    tableRit: false,
    winLoss: '-100',
    playerCards: ['10S', 'JD'],
    tableCards: ['6H', 'JH', '2H', 'QS', '8H'],
    tableRitCards: [],
    evUsed: false,
    splashDropped: true,
    megaSplashDropped: true,
    splashAmount: 10000,
    isDoubleBoard: false,
    isBombPot: false,
    doubleBoardCards: [],
    bombAnte: 0
  },
  {
    blinds: '50.00/100.00',
    bigBlind: '100.00',
    smallBlind: '50.00',
    ante: '0',
    handId: '16594958',
    startDateTime: '2024-11-26 16:22:27',
    tableRit: true,
    winLoss: '-197',
    playerCards: ['AS', '8D'],
    tableCards: ['JD', 'QC', '6C', '3H', '5C'],
    tableRitCards: ['10S', '7S', 'QD', 'JC', '9S'],
    evUsed: false,
    splashDropped: true,
    megaSplashDropped: true,
    splashAmount: 10000,
    isDoubleBoard: false,
    isBombPot: false,
    doubleBoardCards: [],
    bombAnte: 0
  },
  {
    blinds: '50.00/100.00',
    bigBlind: '100.00',
    smallBlind: '50.00',
    ante: '0',
    handId: '16594935',
    startDateTime: '2024-11-26 15:28:25',
    tableRit: true,
    winLoss: '15436',
    playerCards: ['4H', 'KS'],
    tableCards: ['AS', 'KC', '8S', 'QH', '4D'],
    tableRitCards: ['8D', '6H', '5C', '2C', 'KH'],
    evUsed: false,
    splashDropped: false,
    megaSplashDropped: false,
    splashAmount: 0,
    isDoubleBoard: false,
    isBombPot: false,
    doubleBoardCards: [],
    bombAnte: 0
  },
  {
    blinds: '50.00/100.00',
    bigBlind: '100.00',
    smallBlind: '50.00',
    ante: '0',
    handId: '16594934',
    startDateTime: '2024-11-26 15:28:02',
    tableRit: false,
    winLoss: '35',
    playerCards: ['10D', '5C'],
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
  },
  {
    blinds: '50.00/100.00',
    bigBlind: '100.00',
    smallBlind: '50.00',
    ante: '0',
    handId: '16594933',
    startDateTime: '2024-11-26 15:27:19',
    tableRit: false,
    winLoss: '170',
    playerCards: ['QD', '8D'],
    tableCards: ['QS', '4H', '7C', '3S', '5D'],
    tableRitCards: [],
    evUsed: false,
    splashDropped: true,
    megaSplashDropped: true,
    splashAmount: 40000,
    isDoubleBoard: false,
    isBombPot: false,
    doubleBoardCards: [],
    bombAnte: 0
  },
  {
    blinds: '50.00/100.00',
    bigBlind: '100.00',
    smallBlind: '50.00',
    ante: '0',
    handId: '16594932',
    startDateTime: '2024-11-26 15:26:30',
    tableRit: false,
    winLoss: '-100',
    playerCards: ['AC', '9S'],
    tableCards: ['JS', '6S', 'KH', '5C', '7S'],
    tableRitCards: [],
    evUsed: false,
    splashDropped: true,
    megaSplashDropped: true,
    splashAmount: 10000,
    isDoubleBoard: false,
    isBombPot: false,
    doubleBoardCards: [],
    bombAnte: 0
  }
]

const SAMPLE_HAND_REPLAYER_DATA = {
  isPokerShotsHandHistory: true,
  gameName: 'ring',
  handData: {
    hand_id: '163468688',
    type: 'cash',
    hand_detail: {
      total_pot_amount: 20,
      hand_id: '163468688',
      summary: [
        {
          position: 'BB',
          username: 'bhupendra07',
          user_id: 1530476,
          player_cards: ['club_2', 'diamond_8'],
          win_type: null,
          win_loss: '-10',
          is_muck_enabled: false,
          round: 1,
          seat_id: 1,
          starting_chips: 150,
          splash_details: { splash_dropped: false, mega_splash_dropped: false, splash_amount: 0, splash_pot_amount: -10 },
          avatar_details: { avatar_img: 1006, active_avatar: 'internal', avatar_external_image: '' }
        },
        {
          position: 'BTN',
          username: 'Therock33',
          user_id: 3171600,
          player_cards: ['spade_3', 'spade_14'],
          win_type: null,
          win_loss: '5.59',
          is_muck_enabled: false,
          round: 1,
          seat_id: 2,
          starting_chips: 150,
          splash_details: { splash_dropped: false, mega_splash_dropped: false, splash_amount: 0, splash_pot_amount: 5.59 },
          avatar_details: { avatar_img: 9, active_avatar: 'undefined', avatar_external_image: 'undefined' }
        }
      ],
      details: {
        splash_details: { splash_dropped: false, mega_splash_dropped: false, splash_amount: 0 },
        double_board_cards: [],
        is_double_board: false,
        is_bomb_pot: false,
        bomb_ante: 0,
        flop: {
          table_cards: ['spade_4', 'diamond_3', 'spade_7'],
          users_action: [
            { action: 'CHECK', bet: '0', position: 'BB', username: 'bhupendra07', user_id: 1530476 },
            { action: 'RAISE', bet: '10', position: 'BTN', username: 'Therock33', user_id: 3171600 },
            { action: 'FOLD', bet: '0', position: 'BB', username: 'bhupendra07', user_id: 1530476 }
          ]
        },
        turn: [],
        river: [],
        pre_flop: {
          table_cards: [],
          users_action: [
            { action: 'SB', bet: '5', position: 'BTN', username: 'Therock33', user_id: 3171600 },
            { action: 'BB', bet: '10', position: 'BB', username: 'bhupendra07', user_id: 1530476 },
            { action: 'CALL', bet: '5', position: 'BTN', username: 'Therock33', user_id: 3171600 },
            { action: 'CHECK', bet: '0', position: 'BB', username: 'bhupendra07', user_id: 1530476 }
          ]
        }
      },
      is_rit: false,
      table_card: ['spade_4', 'diamond_3', 'spade_7'],
      table_card_rit: []
    },
    start_datetime: '2024-11-11 16:10:56',
    player_cards: ['club_2', 'diamond_8'],
    table_cards: ['spade_4', 'diamond_3', 'spade_7'],
    table_rit: false,
    table_rit_cards: [],
    win_loss: '-10',
    ante: '0',
    big_blind: '10.00',
    small_blind: '5.00',
    ev_used: false,
    is_double_board: false,
    is_bomb_pot: false,
    double_board_cards: [],
    bomb_ante: 0,
    splash_dropped: false,
    mega_splash_dropped: false,
    splash_amount: 0,
    game_id: 18153040001,
    game_type: 'zoompoker'
  }
}

export const HandListingScreen = (): JSX.Element => {
  const [replayerData, setReplayerData] = useState(null)
  const navigation = useNavigation()

  const fetchHandHistory = async () => {
    const result = await Api.getHandHistory({
      user_id: AppConfig.userId,
      session_id: '40452711721279436769572',
      sortKey: 'hand_start_time',
      order: 'asc',
      from: 0,
      size: 100
    })
    return result
  }

  const fetchHandReplayerData = async () => {
    if (replayerData?.handId && replayerData?.sessionId) {
      const result = await Api.getReplayerInfo({
        hand_id: replayerData?.handId,
        game_type: 'zoompoker',
        session_id: replayerData?.sessionId
      })
      return result
    }
    return null
  }

  const results = useQueries({
    queries: [
      {
        queryKey: ['handHistory'],
        queryFn: fetchHandHistory,
        enabled: false
      },
      {
        queryKey: ['replayer'],
        queryFn: fetchHandReplayerData,
        enabled: !!replayerData
      }
    ]
  })

  const [handHistoryInfo, handReplayerInfo] = results || {}
  // data to be used when api is working
  const { data: handHistory, isLoading: loadingHandHistory, error: errorInHandHistory } = handHistoryInfo || {}
  const { data: replayerInfo, isLoading: loadingReplayerInfo, error: errorInReplayerInfos } = handReplayerInfo || {}

  const onHandItemPress = useCallback((item: any, index: number): void => {
    console.log(item, index)
  }, [])

  const onHandPlayPress = useCallback((index: number): void => {
    console.log(index)
    // handHistory[index] when api will work
    // setReplayerData(SAMPLE_HAND_REPLAYER_DATA)
    navigation.navigate('PokerTableReplayer', SAMPLE_HAND_REPLAYER_DATA)
  }, [])

  useEffect(() => {
    if (replayerData) {
      // pass replayerInfo into hand replayer
      // navigation.navigate('PokerTableReplayer', SAMPLE_HAND_REPLAYER_DATA)
    }
  }, [replayerData])

  const renderItem = useCallback(
    ({ item, index }): JSX.Element => (
      <HandListingCard
        data={item}
        showHandPlayIcon={true}
        onItemPress={() => onHandItemPress(item, index)}
        onHandPlayPress={() => onHandPlayPress(index)}
      />
    ),
    []
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand Listings'} />
      <CustomFlashList
        estimatedItemSize={HAND_SESSION_ITEM_HEIGHT}
        data={handsData}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.FlatListContainer}
      />
    </View>
  )
}
