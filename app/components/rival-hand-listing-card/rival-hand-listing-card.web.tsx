import React, { useState, JSX, useEffect } from 'react'
import { OverlapCardHolder } from '../overlap-card-holder'
import { styles } from './rival-hand-listing-card.module.styles'
import { colors } from '@poker-shots/theme'
import { CardType, getImage } from '@poker-shots/assets'
import { LinearGradient } from 'expo-linear-gradient'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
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
import { getMaskedHandId } from '../hand-listing-card/hand-listing-card.helper'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { WinnerSection } from './components/winner-section'
import { transformCardMapping } from '@poker-shots/utils'

const CARD_DIMENSIONS = {
  cardHeight: 30,
  cardWidth: 20,
  overlapMargin: 20
}
const HAND_HISTORY_HIT_SLOP = { top: 20, right: 20, bottom: 20, left: 20 }

interface RivalHandsListingCardProps {
  data: {
    sessionId?: string
    is_tournament?: boolean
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
    isHandTagged: boolean
    profit_loss_bb: number
    totalPots?: number
    total_pot_bb?: number
    winnerArray?: any[]
  }
  onItemPress?: () => void
  onHandPlayPress?: () => void
  showHandPlayIcon: boolean
  isWeb?: boolean
  isTournament?: boolean
  onHandleHandClick?: any
  isTagBookmarked?: () => any
  onBookmarkClick?: any
  onClickHandId?: (handId: string) => void
  isSelected?: boolean
  handleWinnerData?: any
  customSelectedCardArrow?: object
  customSelectedCardArrowInner?: object
  selectedGameType?: string
  screenName?: string
  setIsWinnersSheetVisible?: (isWinnersSheetVisible: boolean) => void
}

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'HandInfoScreen'>

export const RivalHandsListingCard = React.memo(
  (props: RivalHandsListingCardProps): JSX.Element => {
    const {
      data,
      showHandPlayIcon,
      onItemPress,
      isWeb,
      isTournament,
      onHandleHandClick = () => {},
      onBookmarkClick,
      isSelected,
      customSelectedCardArrow,
      customSelectedCardArrowInner,
      screenName = '',
      setIsWinnersSheetVisible,
      handleWinnerData,
      selectedGameType
    } = props
    const {
      startDateTime,
      playerCards,
      tableCards,
      tableRitCards,
      doubleBoardCards,
      bigBlind,
      splashAmount,
      megaSplashDropped,
      bombAnte,
      isBombPot,
      isHandTagged,
      handId,
      totalPots,
      total_pot_bb,
      winnerArray
    } = data

    const topWinnerArrayCards = winnerArray?.[0]?.player_cards
    const updatedPlayerCards = transformCardMapping(topWinnerArrayCards) || playerCards

    const navigation = useNavigation<NavigationType>()
    const [replayerData, setReplayerData] = useState({})
    const [fetchingReplayerData, setFetchingReplayerData] = useState(false)
    const [requestTimestamp, setRequestTimestamp] = useState(0)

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

    const onHandPlayPressed = () => {
      if (showHandPlayIcon) {
        setFetchingReplayerData(true)
        setRequestTimestamp(Date.now())
      }
    }

    useEffect(() => {
      if (errorInHandReplayerData) {
        setFetchingReplayerData(false)
        setReplayerData({})
      }
    }, [errorInHandReplayerData])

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
                  width: updatedPlayerCards.length * CARD_DIMENSIONS.cardWidth,
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <OverlapCardHolder
                  cards={[updatedPlayerCards]}
                  cardHeight={CARD_DIMENSIONS.cardHeight}
                  cardWidth={CARD_DIMENSIONS.cardWidth}
                  frontCardType="classic"
                  backCardType="classic"
                />
              </View>
              <Text style={styles.Label}>Winning Cards</Text>
            </View>

            {/* Divider Line */}
            <LinearGradient colors={[colors.palette.grey06, colors.palette.grey524, colors.palette.grey06]} style={styles.GradientLine} />

            {/* Board Cards Section */}
            <View style={[styles.CardsView, doubleBoardCards.length || tableRitCards.length ? styles.DoubleCardsView : null]}>
              <View
                style={{
                  width: tableCards.length ? tableCards.length * CARD_DIMENSIONS.cardWidth : 5 * CARD_DIMENSIONS.cardWidth,
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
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

          <WinnerSection
            setIsWinnersSheetVisible={setIsWinnersSheetVisible}
            winnerArray={winnerArray}
            handleWinnerData={handleWinnerData}
          />

          <View style={styles.FlexContainerBetween}>
            {/* Profit/Loss Section */}
            <VerticalItemInfo
              icon={<CustomImage source={getImage('grouped_coins')} style={styles.GroupedCoins} />}
              information={`${totalPots}`}
              subInformation={`(${total_pot_bb}BB)`}
              label="Total Pot"
              primaryColor={colors.palette.black00}
              secondaryColor={colors.palette.black00}
            />

            {/* Replay Hand Section */}
            {
              <CustomTouchableOpacity
                hitSlop={HAND_HISTORY_HIT_SLOP}
                style={[styles.HandPlayButton, !showHandPlayIcon && styles.DisabledHandReplayStyle]}
                onPress={onHandPlayPressed}
              >
                {fetchingReplayerData ? (
                  <ActivityIndicator size={'small'} />
                ) : (
                  <CustomImage source={getImage('session_listing_play_icon')} resizeMode="contain" style={styles.ReplayButtonIcon} />
                )}
                <Text style={styles.ReplayText}>Replay Hand</Text>
              </CustomTouchableOpacity>
            }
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
  (prevProps, nextProps) => prevProps.data.handId === nextProps.data.handId && prevProps.isSelected === nextProps.isSelected
)
