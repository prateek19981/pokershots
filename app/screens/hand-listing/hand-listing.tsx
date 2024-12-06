import React, { useCallback, JSX } from 'react'
import { StyleSheet, View, ViewStyle } from 'react-native'
import { CustomFlashList } from 'app/components/custom-flash-list/custom-flash-list'
import { HandListingCard } from 'app/components/hand-listing-card'
import { colors } from 'app/theme/colors'
import { ScreenHeader } from '../../components'

const HAND_SESSION_ITEM_HEIGHT = 178

const HAND_HISTORY_LIST_PADDING_BOTTOM = 100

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
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594960',
    'startDateTime': '2024-11-26 16:26:19',
    'tableRit': false,
    'winLoss': '-50',
    'playerCards': [
      'KS',
      '6H'
    ],
    'tableCards': [],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': false,
    'megaSplashDropped': false,
    'splashAmount': 0,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594959',
    'startDateTime': '2024-11-26 16:23:16',
    'tableRit': false,
    'winLoss': '-100',
    'playerCards': [
      '10S',
      'JD'
    ],
    'tableCards': [
      '6H',
      'JH',
      '2H',
      'QS',
      '8H'
    ],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': true,
    'megaSplashDropped': true,
    'splashAmount': 10000,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594958',
    'startDateTime': '2024-11-26 16:22:27',
    'tableRit': true,
    'winLoss': '-197',
    'playerCards': [
      'AS',
      '8D'
    ],
    'tableCards': [
      'JD',
      'QC',
      '6C',
      '3H',
      '5C'
    ],
    'tableRitCards': [
      '10S',
      '7S',
      'QD',
      'JC',
      '9S'
    ],
    'evUsed': false,
    'splashDropped': true,
    'megaSplashDropped': true,
    'splashAmount': 10000,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594935',
    'startDateTime': '2024-11-26 15:28:25',
    'tableRit': true,
    'winLoss': '15436',
    'playerCards': [
      '4H',
      'KS'
    ],
    'tableCards': [
      'AS',
      'KC',
      '8S',
      'QH',
      '4D'
    ],
    'tableRitCards': [
      '8D',
      '6H',
      '5C',
      '2C',
      'KH'
    ],
    'evUsed': false,
    'splashDropped': false,
    'megaSplashDropped': false,
    'splashAmount': 0,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594934',
    'startDateTime': '2024-11-26 15:28:02',
    'tableRit': false,
    'winLoss': '35',
    'playerCards': [
      '10D',
      '5C'
    ],
    'tableCards': [],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': false,
    'megaSplashDropped': false,
    'splashAmount': 0,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594933',
    'startDateTime': '2024-11-26 15:27:19',
    'tableRit': false,
    'winLoss': '170',
    'playerCards': [
      'QD',
      '8D'
    ],
    'tableCards': [
      'QS',
      '4H',
      '7C',
      '3S',
      '5D'
    ],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': true,
    'megaSplashDropped': true,
    'splashAmount': 40000,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  },
  {
    'blinds': '50.00/100.00',
    'bigBlind': '100.00',
    'smallBlind': '50.00',
    'ante': '0',
    'handId': '16594932',
    'startDateTime': '2024-11-26 15:26:30',
    'tableRit': false,
    'winLoss': '-100',
    'playerCards': [
      'AC',
      '9S'
    ],
    'tableCards': [
      'JS',
      '6S',
      'KH',
      '5C',
      '7S'
    ],
    'tableRitCards': [],
    'evUsed': false,
    'splashDropped': true,
    'megaSplashDropped': true,
    'splashAmount': 10000,
    'isDoubleBoard': false,
    'isBombPot': false,
    'doubleBoardCards': [],
    'bombAnte': 0
  }
]

//TODO : Implement below functions

export const HandListingScreen = (): JSX.Element  => {

  const onHandItemPress = useCallback((item: any, index: number): void => {
    console.log(item, index)
  }, [])

  const onHandPlayPress = useCallback((index: number): void => {
    console.log(index)
  }, [])
  const renderItem = useCallback(({ item, index }): JSX.Element => (
    <HandListingCard
      data={item}
      showHandPlayIcon={true}
      onItemPress={() => onHandItemPress(item, index)}
      onHandPlayPress={() => onHandPlayPress(index)}
    />
  ), [])

  return (
    <View style = {styles.Container}>
      <ScreenHeader title={'Hand Listings'}/>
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

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  FlatListContainer: {
    paddingTop: 10,
    paddingBottom: HAND_HISTORY_LIST_PADDING_BOTTOM,
    paddingHorizontal: 16
  } as ViewStyle

})