import React, { useCallback, JSX, useState, useEffect } from 'react'
import { View } from 'react-native'
import { CustomFlashList, HandListingCard, ScreenHeader } from '@poker-shots/components'
import { Api } from '../../services/api/api'
import { useQueries } from '@tanstack/react-query'
import { useNavigation } from '@react-navigation/native'
import { styles } from './hand-listing.styles'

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
  index: 0,
  handHistoryList: [
    {
      blinds: '50.00/100.00',
      bigBlind: '100.00',
      smallBlind: '50.00',
      ante: '0',
      handId: '16602681',
      startDateTime: '2024-12-20 09:40:03',
      tableRit: false,
      winLoss: '25',
      playerCards: ['KS', 'JS'],
      tableCards: [],
      tableRitCards: [],
      evUsed: false,
      splashDropped: true,
      megaSplashDropped: false,
      splashAmount: 100,
      isDoubleBoard: false,
      isBombPot: false,
      doubleBoardCards: [],
      bombAnte: 0
    }
  ],
  isAPIHandHistory: true,
  tableId: 376466,
  gameName: 'ring',
  miniGamesTypeId: 1
}

//TODO : Implement below functions

export const HandListingScreen = (): JSX.Element => {
  const [replayerData, setReplayerData] = useState(null)
  const navigation = useNavigation()

  const fetchHandHistory = async () => {
    const result = await Api.getHandHistory({
      user_id: 4045271,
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
    setReplayerData(SAMPLE_HAND_REPLAYER_DATA)
  }, [])

  useEffect(() => {
    if (replayerData) {
      // pass replayerInfo into hand replayer
      navigation.navigate('PokerTableReplayer', {
        index: 0,
        handHistoryList: [
          {
            blinds: '50.00/100.00',
            bigBlind: '100.00',
            smallBlind: '50.00',
            ante: '0',
            handId: '16602681',
            startDateTime: '2024-12-20 09:40:03',
            tableRit: false,
            winLoss: '25',
            playerCards: ['KS', 'JS'],
            tableCards: [],
            tableRitCards: [],
            evUsed: false,
            splashDropped: true,
            megaSplashDropped: false,
            splashAmount: 100,
            isDoubleBoard: false,
            isBombPot: false,
            doubleBoardCards: [],
            bombAnte: 0
          }
        ],
        isAPIHandHistory: true,
        tableId: 376466,
        gameName: 'ring',
        miniGamesTypeId: 1
      })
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
