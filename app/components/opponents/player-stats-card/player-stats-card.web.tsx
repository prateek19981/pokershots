import { useNavigation } from '@react-navigation/native'
import React, { useCallback } from 'react'
import { View, Text } from 'react-native'
import { getAvatarIcon, getAvatarImage } from '../../../assets/images'
import { ScreensMap } from '../../../constants/routes.constants'
import { AppConfig } from '../../../services/app-initialization'
import { CustomImage } from '../../custom-image'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { webStyles } from './player-stats-card.module.styles'
import { Shadow } from 'react-native-shadow-2'
import { colors } from '../../../theme/colors'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../../utils/ga-events'
import { openCareerPageForWeb } from '@poker-shots/utils'
import classes from './opponents.module.css'

export interface PlayerStatsCardProps {
  cardInfo: any
}

export const PlayerStatsCard = (props: PlayerStatsCardProps) => {
  const { cardInfo } = props
  const navigation = useNavigation()

  const {
    handsWon = '0',
    isAggressive = false,
    isPassive = false,
    numberOfHands = '0',
    opponentUserAvatar,
    opponentUserName = 'Opponent',
    stats = {},
    winRate = '0',
    opponentUserId
  } = cardInfo || {}

  const handleCareerClick = useCallback((e: any) => {
    e.preventDefault()
    e.stopPropagation()
    openCareerPageForWeb({ opponentUserId: opponentUserId })
  }, [])

  const navigateToGameCareer = () => {
    if (!AppConfig.partnerName) {
      navigation.navigate(ScreensMap.GameCareerMobile.name, {
        userData: { user_id: opponentUserId }
      })
      createGAEvent(GA_EVENT_NAMES.CARD_CLICKED, {
        cardName: GA_FILTER_NAME.YOUR_OPPONENT_CARD,
        screenName: GA_SCREEN_NAMES.OPPONENTS
      })
    } else {
      navigation.navigate(AppConfig.extraConfig?.careerScreenName, { userId: opponentUserId, userName: opponentUserName })
    }
  }

  // Original mobile layout
  return (
    <Shadow style={webStyles.ShadowContainer} distance={6} startColor={colors.palette.white55}>
      <CustomTouchableOpacity activeOpacity={0.8} onPress={handleCareerClick} style={webStyles.CardContainer}>
        {/* Left Section: Avatar and Username */}
        <View style={webStyles.UserInfoContainer}>
          <CustomImage source={getAvatarImage(getAvatarIcon(opponentUserAvatar))} style={webStyles.UserAvatar} />
          <Text style={webStyles.Username}>{opponentUserName}</Text>
          <View style={webStyles.TagContainer}>
            <Text style={webStyles.Tag}>{isAggressive ? 'Aggressive' : 'Passive'}</Text>
          </View>
        </View>

        <View style={webStyles.HorizontalDivider} />

        {/* Stats Section */}
        <View style={webStyles.StatsContainer}>
          <View style={webStyles.StatItem}>
            <Text style={webStyles.StatValue}>{numberOfHands}</Text>
            <Text style={webStyles.StatLabel}>Hands</Text>
          </View>

          <View style={webStyles.VerticalDivider} />

          <View style={webStyles.StatItem}>
            <Text style={webStyles.StatValue}>{handsWon}%</Text>
            <Text style={webStyles.StatLabel}>Hands won</Text>
          </View>

          <View style={webStyles.VerticalDivider} />

          <View style={webStyles.StatItem}>
            <Text style={webStyles.StatValue}>{winRate}BB</Text>
            <Text style={webStyles.StatLabel}>Win Rate</Text>
          </View>

          <View style={webStyles.VerticalDivider} />

          <View style={webStyles.StatItem}>
            <Text style={webStyles.StatValue}>{stats.vpip || '0'}%</Text>
            <Text style={webStyles.StatLabel}>VPIP</Text>
          </View>

          <View style={webStyles.VerticalDivider} />

          <View style={webStyles.StatItem}>
            <Text style={webStyles.StatValue}>{stats.pfr || '0'}%</Text>
            <Text style={webStyles.StatLabel}>PFR</Text>
          </View>

          <View style={webStyles.VerticalDivider} />

          <View style={webStyles.StatItem}>
            <Text style={webStyles.StatValue}>{stats.wsd || '0'}%</Text>
            <Text style={webStyles.StatLabel}>WSD</Text>
          </View>
        </View>
      </CustomTouchableOpacity>
    </Shadow>
  )
}
