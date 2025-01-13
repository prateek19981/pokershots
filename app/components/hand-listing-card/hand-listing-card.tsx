import React, { useState, JSX, useCallback, useEffect } from 'react'
import { OverlapCardHolder } from '../overlap-card-holder'
import { styles } from './hand-listing-card.styles'
import { colors } from '@poker-shots/theme'
import { CardType, getImage } from '@poker-shots/assets'
import { LinearGradient } from 'expo-linear-gradient'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { getFormattedGameBalance } from '@poker-shots/utils'
import { VerticalItemInfo } from '../vertical-item-info'
import { CustomImage } from '../custom-image'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native'
import { DoubleDeckerCard } from '../double-decker-card'
import { HandTaggingModal } from './hand-tagging-modal/hand-tagging-modal'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { Api } from '../../services/api/api'
import { useQuery } from '@tanstack/react-query'

const CARD_DIMENSIONS = {
  cardHeight: 30,
  cardWidth: 20,
  overlapMargin: 20
}
const HAND_HISTORY_HIT_SLOP = { top: 20, right: 20, bottom: 20, left: 20 }

interface HandListingCardProps {
  data: {
    sessionId: string
    handId: string
    startDateTime: string
    playerCards: CardType[]
    tableCards: CardType[]
    tableRitCards: CardType[]
    doubleBoardCards: CardType[]
    winLoss: number
    bigBlind: number
    splashAmount: number
    megaSplashDropped: boolean
    bombAnte: number
    isBombPot: boolean
  }
  onItemPress: () => void
  onHandPlayPress?: () => void
  showHandPlayIcon: boolean
}

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'HandInfoScreen'>

export const HandListingCard = (props: HandListingCardProps): JSX.Element => {
  const { data, showHandPlayIcon, onItemPress, onHandPlayPress } = props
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
    isBombPot
  } = data

  const navigation = useNavigation<NavigationType>()
  const [editingTag, setEditingTag] = useState(false)
  const [replayerData, setReplayerData] = useState({})
  const [fetchingReplayerData, setFetchingReplayerData] = useState(false)

  const tripleBoardCards: CardType[] = doubleBoardCards.length || tableRitCards.length ? ['5H', 'TC', '2C', '8S', '9H'] : []
  const isWinning = +winLoss > 0
  const isWinningAmountZero = +winLoss === 0

  const fetchHandReplayerData = async () => {
    // const result = await Api.getReplayerInfo({
    //   hand_id: data.handId || '20762720300',
    //   game_type: 'zoompoker',
    //   session_id: data.sessionId || '40452711736166622129295'
    // })

    const result = await Api.getReplayerInfo({
      hand_id: data.handId,
      game_type: 'zoompoker',
      session_id: data.sessionId
    })

    setReplayerData(result?.msg)
    return result
  }

  const onHandPlayPressed = useCallback(() => {
    if (onHandPlayPress) {
      onHandPlayPress()
      return
    }

    setFetchingReplayerData(true)
  }, [])

  useEffect(() => {
    if (Object.keys(replayerData || {}).length) {
      // pass replayerInfo into hand replayer
      navigation.navigate('PokerTableReplayer', { handData: replayerData, isPokerShotsHandHistory: true, gameName: 'ring' })
      setFetchingReplayerData(false)
      setReplayerData({})
    }
  }, [replayerData])

  const { data: handReplayerData, error: errorInHandReplayerData } = useQuery({
    queryKey: ['replayer'],
    queryFn: fetchHandReplayerData,
    enabled: fetchingReplayerData
  })

  useEffect(() => {
    if (errorInHandReplayerData) {
      setFetchingReplayerData(false)
      setReplayerData({})
    }
  }, [errorInHandReplayerData])

  const IconComponent = ({ isWinningAmountZero, isWinning }: { isWinningAmountZero: boolean; isWinning: boolean }): JSX.Element => {
    if (isWinningAmountZero) {
      return (
        <View style={styles.FlexContainerBetween}>
          {isWinning ? (
            <CustomImage source={getImage('session_listing_profit')} resizeMode="contain" style={styles.AmountSectionIcon} />
          ) : (
            <CustomImage source={getImage('session_listing_loss')} resizeMode="contain" style={styles.AmountSectionIcon} />
          )}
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

  const onBookmarkClick = () => {
    setEditingTag(true)
  }

  const navigateToHandInfo = () => {
    navigation.navigate(ScreensMap.HandInfoScreen.name, { handData: data })
  }

  const MainInfoComponent = (): JSX.Element => {
    return (
      <TouchableOpacity onPress={navigateToHandInfo}>
        <View style={styles.FlexContainerBetween}>
          <Text style={styles.HandId}>
            Hand Id: {handId}
            {/* TODO: Add Icon from icomoon */}
          </Text>
          <View style={styles.DateContainer}>
            <Text style={styles.Date}>{startDateTime}</Text>
            <TouchableOpacity onPress={onBookmarkClick}>
              <CustomImage source={getImage('bookmark_icon')} style={styles.BookmarkIcon} />
            </TouchableOpacity>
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
          <View
            style={[
              styles.CardsView,
              tripleBoardCards.length
                ? styles.TripleCardsView
                : doubleBoardCards.length || tableRitCards.length
                ? styles.DoubleCardsView
                : null
            ]}
          >
            <View style={{ width: tableCards.length ? tableCards.length * CARD_DIMENSIONS.cardWidth : 5 * CARD_DIMENSIONS.cardWidth }}>
              <OverlapCardHolder
                cards={[
                  tableCards,
                  doubleBoardCards.length ? doubleBoardCards : tableRitCards,
                  tripleBoardCards.length ? tripleBoardCards : []
                ]}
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
          {/* Profit/Loss Section */}
          <VerticalItemInfo
            icon={<IconComponent isWinningAmountZero={isWinningAmountZero} isWinning={isWinning} />}
            information={`${convertNumberToCommasKLC(winLoss, true)}`}
            subInformation={`(${getFormattedGameBalance(winLoss, bigBlind, true)})`}
            label="Profit/Loss"
            primaryColor={isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redA80}
            secondaryColor={isWinningAmountZero ? colors.palette.gold32 : isWinning ? colors.palette.green16 : colors.palette.red1606}
          />

          {/* Replay Hand Section */}
          {showHandPlayIcon ? (
            <TouchableOpacity hitSlop={HAND_HISTORY_HIT_SLOP} style={styles.HandPlayButton} onPress={onHandPlayPressed}>
              {fetchingReplayerData ? (
                <ActivityIndicator size={'small'} />
              ) : (
                <CustomImage source={getImage('session_listing_play_icon')} resizeMode="contain" style={styles.AmountSectionIcon} />
              )}
              <Text style={styles.ReplayText}>Replay Hand</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        <HandTaggingModal editingTag={editingTag} setEditingTag={setEditingTag} handId={handId} />
      </TouchableOpacity>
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
    <DoubleDeckerCard
      topContainerComponent={<HeaderComponent />}
      mainInfoComponent={<MainInfoComponent />}
      customStyles={styles.CustomStyles}
      onPress={onItemPress}
      mainInfoStyles={styles.MainInfo}
    />
  )
}
