import React, { useState, JSX, useCallback, useEffect } from 'react'
import { OverlapCardHolder } from '../overlap-card-holder'
import { makeStyles } from './rival-hand-listing-card-styles'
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
import { HandTaggingModal } from '../hand-listing-card/hand-tagging-modal/hand-tagging-modal'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { Api } from '../../services/api/api'
import { useQuery } from '@tanstack/react-query'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import * as Clipboard from 'expo-clipboard'
import { TagCreationErrorModal } from '../hand-listing-card/tag-creation-error-modal/tag-creation-error-modal'
import { getMaskedHandId } from '../hand-listing-card/hand-listing-card.helper'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { WinnerSection } from './components/winner-section'
import { transformCardMapping } from '@poker-shots/utils'
import { GAME_TYPES } from '../../screens/analyse-tagged-hands/analyse-tagged-hands.props'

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
    winLoss: string
    bigBlind: number
    splashAmount: number
    megaSplashDropped: boolean
    bombAnte: number
    isBombPot: boolean
    isHandTagged: boolean
    profit_loss_bb?: number
    totalPots?: number
    total_pot_bb?: number
    winnerArray?: any[]
  }
  showHandPlayIcon: boolean
  isWeb?: boolean
  onHandleHandClick?: any
  isTagBookmarked?: any
  onBookmarkClick?: any
  isTournament?: boolean
  onClickHandId?: (handId: string) => void
  handleWinnerData?: any
  isSelected?: boolean
  selectedGameType?: string
  screenName?: string
  isWinnersSheetVisible?: boolean
  setIsWinnersSheetVisible?: (isWinnersSheetVisible: boolean) => void
}

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'HandInfoScreen'>

export const RivalHandsListingCard = (props: RivalHandsListingCardProps): JSX.Element => {
  const {
    data,
    showHandPlayIcon,
    isWeb,
    isTournament,
    onHandleHandClick = () => {},
    selectedGameType,
    screenName = '',
    setIsWinnersSheetVisible,
    handleWinnerData,
    isSelected
  } = props
  const {
    handId,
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
    totalPots,
    total_pot_bb,
    winnerArray
  } = data

  const topWinnerArrayCards = winnerArray?.[0]?.player_cards
  const updatedPlayerCards = transformCardMapping(topWinnerArrayCards) || playerCards

  const styles = makeStyles(false)

  const navigation = useNavigation<NavigationType>()
  const [editingTag, setEditingTag] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [isTagBookmarked, setIsTagBookmarked] = useState(false)
  const [replayerData, setReplayerData] = useState({})
  const [fetchingReplayerData, setFetchingReplayerData] = useState(false)
  const [isTagCreationErrorModalVisible, setIsTagCreationErrorModalVisible] = useState(false)
  const [requestTimestamp, setRequestTimestamp] = useState(0)

  // const tripleBoardCards: CardType[] = doubleBoardCards.length || tableRitCards.length ? ['5H', 'TC', '2C', '8S', '9H'] : []

  const copyHandIdToClipboard = async (handId: string) => {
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
    if (showHandPlayIcon) {
      setFetchingReplayerData(true)
      setRequestTimestamp(Date.now())
    }
  }

  useEffect(() => {
    if (Object.keys(replayerData || {}).length) {
      // pass replayerInfo into hand replayer
      navigation.navigate('PokerTableReplayer', { handData: replayerData, isPokerShotsHandHistory: true, gameName: 'ring' })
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

  const onBookmarkClick = () => {
    setEditingTag(true)
    createGAEvent(GA_EVENT_NAMES.BOOKMARK_HAND_BUTTON_CLICKED, { screenName })
  }

  const handleSaveBookmark = (isBookMarked = false) => {
    setIsTagBookmarked(isBookMarked)
  }

  const navigateToHandInfo = () => {
    if (!isWeb) {
      navigation.navigate(ScreensMap.HandInfoScreen.name, { handData: data, selectedGameType, screenName, isTournament, isRival: true })
      createGAEvent(GA_EVENT_NAMES.HAND_CARD_CLICKED, { screenName })
    }
    return onHandleHandClick(data)
  }

  const MainInfoComponent = (): JSX.Element => {
    const maskedHandId = getMaskedHandId(handId)
    const isHandTaggedOrBookmarked = isHandTagged || isTagBookmarked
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
            <CustomTouchableOpacity onPress={onBookmarkClick}>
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

        <WinnerSection winnerArray={winnerArray} setIsWinnersSheetVisible={setIsWinnersSheetVisible} handleWinnerData={handleWinnerData} />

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

  const onUpdateIsTagCreationErrorModalVisible = useCallback((value: boolean) => {
    setIsTagCreationErrorModalVisible(value)
  }, [])

  const onUpdateIsEditingTag = useCallback((value: boolean) => {
    setEditingTag(value)
  }, [])

  return (
    <>
      <DoubleDeckerCard
        topContainerComponent={<HeaderComponent />}
        mainInfoComponent={<MainInfoComponent />}
        customStyles={{
          ...styles.CustomStyles
        }}
        onPress={navigateToHandInfo}
        mainInfoStyles={styles.MainInfo}
      />

      <HandTaggingModal
        onUpdateIsTagCreationErrorModalVisible={onUpdateIsTagCreationErrorModalVisible}
        editingTag={editingTag}
        onUpdateIsEditingTag={onUpdateIsEditingTag}
        handId={handId}
        isTournament={selectedGameType === GAME_TYPES.TOURNAMENT}
        onSaveBookmark={handleSaveBookmark}
        isRivalHand={true}
        setErrorMessage={setErrorMessage}
      />

      <TagCreationErrorModal
        onUpdateIsTagCreationErrorModalVisible={onUpdateIsTagCreationErrorModalVisible}
        isTagCreationErrorModalVisible={isTagCreationErrorModalVisible}
        selectedGameType={selectedGameType}
        errorMessage={errorMessage}
      />
    </>
  )
}
