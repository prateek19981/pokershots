import React, { useState, JSX, useCallback, useEffect } from 'react'
import { OverlapCardHolder } from '../overlap-card-holder'
import { styles } from './hand-listing-card.module.styles'
import { colors } from '@poker-shots/theme'
import { CardType, getImage } from '@poker-shots/assets'
import { LinearGradient } from 'expo-linear-gradient'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { getFormattedGameBalance } from '@poker-shots/utils'
import { VerticalItemInfo } from '../vertical-item-info'
import { CustomImage } from '../custom-image'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList, ScreensMap } from '@poker-shots/constants'
import { ActivityIndicator, Text, View } from 'react-native'
import { DoubleDeckerCard } from '../double-decker-card'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { Api } from '../../services/api/api'
import { useQuery } from '@tanstack/react-query'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import * as Clipboard from 'expo-clipboard'
import { extractNumericValue, getMaskedHandId } from './hand-listing-card.helper'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { GAME_TYPE_VS_IMAGE } from '../session-listing-card/session-listing-card.constants'

const copyHandIdToClipboard = async (handId: string) => {
  Clipboard.setStringAsync(handId)
}

const CARD_DIMENSIONS = {
  cardHeight: 30,
  cardWidth: 20,
  overlapMargin: 20
}
const HAND_HISTORY_HIT_SLOP = { top: 20, right: 20, bottom: 20, left: 20 }

interface HandListingCardProps {
  data: {
    sessionId?: string
    is_tournament?: boolean
    handId: string
    startDateTime: string
    playerCards: CardType[]
    tableCards: CardType[]
    tableRitCards: CardType[]
    tableRit2Cards: CardType[]
    doubleBoardCards: CardType[]
    winLoss: number
    bigBlind: number
    splashAmount: number
    megaSplashDropped: boolean
    bombAnte: number
    isBombPot: boolean
    isHandTagged: boolean
    profit_loss_bb: number
    hand_features?: string[]
  }
  onItemPress?: () => void
  onHandPlayPress?: () => void
  isWeb?: boolean
  isTournament?: boolean
  onHandleHandClick?: any
  isTagBookmarked?: () => any
  onBookmarkClick?: any
  onClickHandId?: (handId: string) => void
  isSelected?: boolean
  customSelectedCardArrow?: object
  customSelectedCardArrowInner?: object
  selectedGameType?: string
  screenName?: string
}

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'HandInfoScreen'>

export const HandListingCard = React.memo(
  (props: HandListingCardProps): JSX.Element => {
    const {
      data,
      onItemPress,
      onHandPlayPress,
      isWeb,
      isTournament,
      onHandleHandClick = () => {},
      onClickHandId = null,
      onBookmarkClick,
      isSelected,
      customSelectedCardArrow,
      customSelectedCardArrowInner,
      selectedGameType,
      screenName = ''
    } = props
    const {
      startDateTime,
      playerCards,
      tableCards,
      tableRitCards,
      tableRit2Cards,
      doubleBoardCards,
      winLoss,
      bigBlind,
      splashAmount,
      megaSplashDropped,
      bombAnte,
      isBombPot,
      isHandTagged,
      profit_loss_bb,
      handId,
      hand_features
    } = data

    const navigation = useNavigation<NavigationType>()
    const [replayerData, setReplayerData] = useState({})
    const [fetchingReplayerData, setFetchingReplayerData] = useState(false)
    const [requestTimestamp, setRequestTimestamp] = useState(0)

    // const tripleBoardCards: CardType[] = doubleBoardCards.length || tableRitCards.length ? ['5H', 'TC', '2C', '8S', '9H'] : []
    const updatedWinLoss = extractNumericValue(winLoss)
    const isWinning = updatedWinLoss > 0
    const isWinningAmountZero = updatedWinLoss === 0

    const copyHandIdToClipboard = async (handId: string) => {
      Clipboard.setStringAsync(handId)
      Clipboard.setStringAsync(handId)
      createGAEvent(GA_EVENT_NAMES.HAND_ID_COPY_CLICKED, { screenName })
    }

    const fetchHandReplayerData = async () => {
      const result = await Api.getReplayerInfo({
        hand_id: data.handId,
        game_type: selectedGameType === 'tournament' ? 'tournament' : 'zoompoker',
        session_id: data.sessionId
      })

      setReplayerData(result?.msg)
      return result
    }

    const onHandPlayPressed = () => {
      setFetchingReplayerData(true)
      setRequestTimestamp(Date.now())
    }

    useEffect(() => {
      if (Object.keys(replayerData || {}).length) {
        // send event to desktop for replayer request
        window.parent?.postMessage({
          type: 'OPEN_EXT_WINDOW',
          eventName: 'OPEN_HAND_REPLAYER',
          eventParams: {
            handData: replayerData
          }
        })
        setFetchingReplayerData(false)
        setReplayerData({})
      }
    }, [replayerData])

    const { data: handReplayerData, error: errorInHandReplayerData } = useQuery({
      queryKey: [`replayer-${data.handId}-${data.sessionId}-${requestTimestamp}`],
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

    const navigateToHandInfo = () => {
      if (!isWeb) {
        navigation.navigate(ScreensMap.HandInfoScreen.name, { handData: data, selectedGameType, isTournament })
      }
      return onHandleHandClick(data)
    }

    const MainInfoComponent = (): JSX.Element => {
      const maskedHandId = getMaskedHandId(handId)
      const isHandTaggedOrBookmarked = isHandTagged
      const tagMarkedIcon = isHandTaggedOrBookmarked ? 'bookmarked_icon' : 'bookmark_icon'
      const cards = [tableCards, doubleBoardCards.length ? doubleBoardCards : tableRitCards, tableRit2Cards]
      const shouldShowDoubleCards = doubleBoardCards.length || tableRitCards.length || tableRit2Cards?.length
      return (
        <CustomTouchableOpacity onPress={navigateToHandInfo}>
          <View style={styles.FlexContainerBetween}>
            <View style={styles.IconContainer}>
              <Text style={styles.HandId}>Hand Id: {maskedHandId}</Text>
              <CustomTouchableOpacity onPress={() => copyHandIdToClipboard(handId)}>
                <CustomImage source={getImage('copy_icon')} style={styles.copyIcon} />
              </CustomTouchableOpacity>
            </View>
            <View style={styles.DateContainer}>
              <Text style={styles.Date}>{startDateTime}</Text>
              <CustomTouchableOpacity onPress={() => onBookmarkClick(handId)}>
                <CustomImage source={getImage(tagMarkedIcon)} style={styles.IconStyle} />
              </CustomTouchableOpacity>
            </View>
          </View>

          <View style={styles.DividerContainer}>
            <View style={styles.DashedDivider} />
          </View>

          <View style={styles.FlexCardsContainer}>
            {/* My Cards Section */}
            <View style={styles.CardsView}>
              <View
                style={{
                  height: CARD_DIMENSIONS.cardHeight,
                  width: playerCards.length * CARD_DIMENSIONS.cardWidth,
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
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
            <View style={[styles.CardsView, shouldShowDoubleCards ? styles.DoubleCardsView : null]}>
              <View
                style={{
                  width: tableCards.length ? tableCards.length * CARD_DIMENSIONS.cardWidth : 5 * CARD_DIMENSIONS.cardWidth,
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <OverlapCardHolder
                  cards={cards}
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
              subInformation={`(${profit_loss_bb}BB)`}
              label="Profit/Loss"
              primaryColor={isWinningAmountZero ? colors.palette.black212 : isWinning ? colors.palette.green0F : colors.palette.redD5}
              secondaryColor={isWinningAmountZero ? colors.palette.gold32 : isWinning ? colors.palette.green16 : colors.palette.red1606}
            />

            {/* Replay Hand Section */}

            <CustomTouchableOpacity hitSlop={HAND_HISTORY_HIT_SLOP} style={styles.HandPlayButton} onPress={onHandPlayPressed}>
              {fetchingReplayerData ? (
                <ActivityIndicator size={'small'} />
              ) : (
                <CustomImage source={getImage('session_listing_play_icon')} resizeMode="contain" style={styles.ReplayButtonIcon} />
              )}
              <Text style={styles.ReplayText}>Replay Hand</Text>
            </CustomTouchableOpacity>
          </View>
        </CustomTouchableOpacity>
      )
    }
    const HeaderComponent = (): JSX.Element | null => {
      const isGameTypesAvailable = hand_features?.length > 0

      if (isGameTypesAvailable) {
        return (
          <View>
            {!isTournament && (
              <View style={styles.TopContainer}>
                <View style={styles.GameTypeContainer}>
                  {hand_features.map((type, index) => (
                    <CustomImage key={index} source={getImage(GAME_TYPE_VS_IMAGE[type])} style={styles.gameTypeIcon} />
                  ))}
                </View>
              </View>
            )}
          </View>
        )
      }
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
          customStyles={{
            ...styles.CustomStyles,
            ...(isSelected ? styles.SelectedCard : {})
          }}
          onPress={onItemPress || navigateToHandInfo}
          mainInfoStyles={styles.MainInfo}
        />
        {isSelected && (
          <>
            <View style={{ ...styles.SelectedCardArrow, ...customSelectedCardArrow }} id="arrow" />
            <View style={{ ...styles.SelectedCardArrowInner, ...customSelectedCardArrowInner }} />
          </>
        )}
      </>
    )
  },
  (prevProps, nextProps) =>
    prevProps.data.handId === nextProps.data.handId &&
    prevProps.isSelected === nextProps.isSelected &&
    prevProps.data.isHandTagged === nextProps.data.isHandTagged
)
