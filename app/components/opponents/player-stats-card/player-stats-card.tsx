import { useNavigation } from '@react-navigation/native'
import React from 'react'
import { View, Text } from 'react-native'
import { getAvatarIcon, getAvatarImage } from '../../../assets/images'
import { ScreensMap } from '../../../constants/routes.constants'
import { AppConfig } from '../../../services/app-initialization'
import { CustomImage } from '../../custom-image'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'
import { styles } from './player-stats-card.styles'
import { Shadow } from 'react-native-shadow-2'
import { colors } from '../../../theme/colors'

export interface PlayerStatsCardProps {
  cardInfo: any
}

const PlayerStatsCard = (props: PlayerStatsCardProps) => {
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

  const navigateToGameCareer = () => {
    if (!AppConfig.partnerName) {
      navigation.navigate(ScreensMap.GameCareerMobile.name, {
        userData: { user_id: opponentUserId }
      })
    } else {
      navigation.navigate(AppConfig.extraConfig?.careerScreenName, { userId: opponentUserId, userName: opponentUserName })
    }
  }

  return (
    <Shadow
      style={styles.ShadowContainer}
      distance={6} // Controls shadow intensity
      startColor={colors.palette.white55} // Shadow color with opacity
    >
      <CustomTouchableOpacity activeOpacity={0.8} onPress={navigateToGameCareer} style={styles.CardContainer}>
        {/* Top Section: Avatar, Username, and Tag */}
        <View style={styles.Header}>
          <CustomImage source={getAvatarImage(getAvatarIcon(opponentUserAvatar))} style={styles.UserAvatar} />
          <Text style={styles.Username}>{opponentUserName}</Text>
          {isAggressive || isPassive
            ? (
              <View style={styles.TagContainer}>
                <Text style={styles.Tag}>{isAggressive ? 'Aggressive' : 'Passive'}</Text>
              </View>
            )
            : null}
        </View>

        <View style={styles.HorizontalDivider} />

        {/* Stats Section */}
        <View style={styles.StatsContainer}>
          <View style={styles.StatItem}>
            <Text style={styles.StatValue}>{numberOfHands}</Text>
            <Text style={styles.StatLabel}>Hands</Text>
          </View>

          <View style={styles.VerticalDivider} />

          <View style={styles.StatItem}>
            <Text style={styles.StatValue}>{handsWon}%</Text>
            <Text style={styles.StatLabel}>Total Win</Text>
          </View>

          <View style={styles.VerticalDivider} />

          <View style={styles.StatItem}>
            <Text style={styles.StatValue}>{winRate}%</Text>
            <Text style={styles.StatLabel}>Win Rate</Text>
          </View>
        </View>

        <View style={styles.MarginVertical}>
          <View style={styles.HorizontalDivider} />
        </View>

        {/* Bottom Row */}
        <View style={styles.StatsContainer}>
          <View style={styles.StatItem}>
            <Text style={styles.StatValue}>{stats.vpip || '0%'}</Text>
            <Text style={styles.StatLabel}>VPIP</Text>
          </View>

          <View style={styles.VerticalDivider} />

          <View style={styles.StatItem}>
            <Text style={styles.StatValue}>{stats.pfr || '0%'}</Text>
            <Text style={styles.StatLabel}>PFR</Text>
          </View>

          <View style={styles.VerticalDivider} />

          <View style={styles.StatItem}>
            <Text style={styles.StatValue}>{stats.wsd || '0%'}</Text>
            <Text style={styles.StatLabel}>WSD</Text>
          </View>
        </View>
      </CustomTouchableOpacity>
    </Shadow>
  )
}

export default PlayerStatsCard
