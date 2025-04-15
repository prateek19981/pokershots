import { Device, SearchListingProps } from '@poker-shots/utils'
import React, { memo, JSX, useCallback } from 'react'
import { styles } from './search-listing-cards.styles'
import { Image, Text, View } from 'react-native'
import { CustomImage, CustomTouchableOpacity } from '@poker-shots/components'
import { getAvatarIcon, getAvatarImage, getImage } from '@poker-shots/assets'
import { LinearGradient } from 'expo-linear-gradient'
import { colors } from '@poker-shots/theme'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '@poker-shots/constants'
import { StackNavigationProps } from '../../navigation/app-navigator.props'
import { rankImageMap } from '../tournament-score'
import { AppConfig } from '../../services/app-initialization'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../utils/ga-events'

const AVATAR_GRADIENT_COLORS = [colors.palette.black1616, colors.palette.white, colors.palette.black1616]
const defaultImage = getAvatarImage(getAvatarIcon(290))

const ListingCard = ({ data }: { data: SearchListingProps }): JSX.Element => {
  const {
    user_id = 0,
    username = '',
    state = '',
    avatar_img: avatarImg = defaultImage,
    skill_score: skillScore = 1000,
    skill_score_rank: skillScoreRank = 20
  } = data || {}

  const imageUrl = getAvatarImage(getAvatarIcon(Number(avatarImg)))

  const navigation = useNavigation<StackNavigationProps<typeof ScreensMap.GameCareerMobile.name>['navigation']>()

  const renderRank = useCallback((rank: number) => {
    const rankImage = rankImageMap.find((item) => item.rank === rank)
    if (rankImage) {
      return (
        <View style={styles.TopRanks}>
          <Image source={rankImage.imageUrl} resizeMode="contain" style={styles.RankImage} />
        </View>
      )
    }
    return (
      <View style={styles.TopRanks}>
        <Text numberOfLines={1} style={styles.Rank}>
          {rank}
        </Text>
      </View>
    )
  }, [])

  const navigateToGameCareer = () => {
    if (!AppConfig.partnerName) {
      navigation.navigate(ScreensMap.GameCareerMobile.name, {
        userData: data
      })
      createGAEvent(GA_EVENT_NAMES.CARD_CLICKED, {
        cardName: GA_FILTER_NAME.YOUR_OPPONENT_CARD,
        screenName: GA_SCREEN_NAMES.SEARCH_OPPONENTS
      })
    } else {
      navigation.navigate(AppConfig.extraConfig?.careerScreenName, { userId: user_id, userName: username })
    }
  }

  const renderProfile = useCallback(
    () => (
      <View style={styles.AvatarSection}>
        <LinearGradient colors={AVATAR_GRADIENT_COLORS} locations={[0.2, 0.6, 0.8]} style={styles.AvatarContainer}>
          <CustomImage source={imageUrl} resizeMode="contain" style={styles.AvatarImage} />
        </LinearGradient>
        <View style={styles.UserDetails}>
          <Text style={styles.UserName}>{username || ''}</Text>
          <Text style={styles.StateName}>{state || ''}</Text>
        </View>
      </View>
    ),
    [imageUrl, state, username]
  )

  return (
    <CustomTouchableOpacity style={styles.Container} key={user_id} onPress={navigateToGameCareer}>
      <View style={styles.LeftSection}>
        <View style={styles.RankSection}>{renderRank(skillScoreRank)}</View>
        {renderProfile()}
      </View>

      <Text style={styles.SkillScore}>{skillScore}</Text>
    </CustomTouchableOpacity>
  )
}

export const SearchListingCard = memo(ListingCard)
