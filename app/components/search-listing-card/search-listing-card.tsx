import { SearchListingProps } from '@poker-shots/utils'
import React, { memo, JSX, useCallback } from 'react'
import { styles } from './search-listing-cards.styles'
import { Text, View } from 'react-native'
import { CustomImage, CustomImageSource } from '../custom-image'
import { getAvatarIcon, getAvatarImage } from '@poker-shots/assets'
import { LinearGradient } from 'expo-linear-gradient'
import { colors } from '@poker-shots/theme'

interface ImageMapProps {
  rank: number
  imageUrl: CustomImageSource | string
}

const AVATAR_GRADIENT_COLORS  = [colors.palette.black1616, colors.palette.white, colors.palette.black1616]
const defaultImage = getAvatarImage(getAvatarIcon(290))
const imageMap: ImageMapProps[] = [
  {
    rank: 1,
    imageUrl: require('../../assets/images/ranks/rank-1.webp')
  },
  {
    rank: 2,
    imageUrl: require('../../assets/images/ranks/rank-2.webp')
  },
  {
    rank: 3,
    imageUrl: require('../../assets/images/ranks/rank-3.webp')
  }

]

const ListingCard = ({data}: {data: SearchListingProps}): JSX.Element => {
  const {
    user_id: userId,
    username = '',
    state = '',
    avatar_img: avatarImg = defaultImage,
    skill_score: skillScore = 1000,
    skill_score_rank: skillScoreRank = 20
  } = data

  const imageUrl = getAvatarImage(getAvatarIcon(Number(avatarImg)))

  const renderRank = useCallback((rank: number) => {
    const rankImage = imageMap.find((item) => item.rank === rank)
    if (rankImage) {
      return (
        <View style = {styles.TopRanks}>
          <CustomImage source={rankImage.imageUrl} resizeMode='center'/>
        </View>
      )

    }
    return (
      <Text style = {styles.Rank}>{rank}</Text>
    )

  }, [])

  const renderProfile = useCallback(() => (
    <View style = {styles.AvatarSection}>
      <LinearGradient
        colors={AVATAR_GRADIENT_COLORS}
        locations={[0.2, 0.6, 0.8]}
        style ={styles.AvatarContainer}>
        <CustomImage source={imageUrl} resizeMode='contain' style={styles.AvatarImage} />
      </LinearGradient>
      <View style = {styles.UserDetails}>
        <Text style={styles.UserName}>{username || ''}</Text>
        <Text style = {styles.StateName}>{state || ''}</Text>
      </View>
    </View>
  ), [imageUrl, state, username])

  return (
    <View style = {styles.Container} key={userId}>
      <View style = {styles.LeftSection}>
        {renderRank(skillScoreRank)}
        {renderProfile()}
      </View>

      <Text style={styles.SkillScore}>{skillScore}</Text>
    </View>
  )
}

export const SearchListingCard = memo(ListingCard)