import { SearchListingProps } from '@poker-shots/utils'
import React, { memo, JSX, useCallback } from 'react'
import { styles } from './search-listing-cards.styles'
import { Text, TouchableOpacity, View } from 'react-native'
import { CustomImage } from '@poker-shots/components'
import { getAvatarIcon, getAvatarImage } from '@poker-shots/assets'
import { LinearGradient } from 'expo-linear-gradient'
import { colors } from '@poker-shots/theme'
import { useNavigation } from '@react-navigation/native'
import { ScreensMap } from '@poker-shots/constants'
import { StackNavigationProps } from '../../navigation/app-navigator.props'
import { rankImageMap } from '../tournament-score'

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

  const navigation = useNavigation<StackNavigationProps<typeof ScreensMap.GameCareer.name>['navigation']>()

  const renderRank = useCallback((rank: number) => {
    const rankImage = rankImageMap.find((item) => item.rank === rank)
    if (rankImage) {
      return (
        <View style={styles.TopRanks}>
          <CustomImage source={rankImage.imageUrl} resizeMode="center" />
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

  const navigateToCareers = (): void => {
    navigation.navigate('GameCareer', {
      userData: data
    })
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
    <TouchableOpacity style={styles.Container} key={user_id} onPress={navigateToCareers}>
      <View style={styles.LeftSection}>
        <View style={styles.RankSection}>{renderRank(skillScoreRank)}</View>
        {renderProfile()}
      </View>

      <Text style={styles.SkillScore}>{skillScore}</Text>
    </TouchableOpacity>
  )
}

export const SearchListingCard = memo(ListingCard)
