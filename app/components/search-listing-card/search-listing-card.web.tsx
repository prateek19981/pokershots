import React, { memo, useCallback, JSX } from 'react'
import { openCareerPageForWeb, SearchListingProps } from '@poker-shots/utils'
import { View, Text, Image } from 'react-native'
import { getAvatarIcon, getAvatarImage } from '@poker-shots/assets'
import { ScreensMap } from '@poker-shots/constants'
import { AppConfig } from '../../services/app-initialization'
import { rankImageMap } from '../tournament-score'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@poker-shots/theme'
import { StackNavigationProps } from '../../navigation/app-navigator.props'
import { styles } from './search-listing-card.module.styles'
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

  const navigation = useNavigation<StackNavigationProps<typeof ScreensMap.GameCareerMobile.name>['navigation']>()

  const imageUrl = getAvatarImage(getAvatarIcon(Number(avatarImg)))

  const navigateToGameCareer = () => {
    // if (!AppConfig.partnerName) {
    //   navigation.navigate(ScreensMap.GameCareerMobile.name, {
    //     userData: data
    //   })
    // } else {
    //   navigation.navigate(AppConfig.extraConfig?.careerScreenName, { userId: user_id, userName: username })
    // }
    createGAEvent(GA_EVENT_NAMES.CARD_CLICKED, {
      cardName: GA_FILTER_NAME.YOUR_OPPONENT_CARD,
      screenName: GA_SCREEN_NAMES.SEARCH_OPPONENTS
    })
    openCareerPageForWeb()
  }

  const renderRank = useCallback((rank) => {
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

  // Instead of LinearGradient, we'll use a div with background gradient for web
  const GradientView = ({ style, children }) => {
    const gradientStyle = {
      ...style,
      background: `linear-gradient(to right, ${AVATAR_GRADIENT_COLORS[0]}, ${AVATAR_GRADIENT_COLORS[1]}, ${AVATAR_GRADIENT_COLORS[2]})`
    }

    return <View style={gradientStyle}>{children}</View>
  }

  // Custom TouchableOpacity for web
  const CustomTouchableOpacity = ({ style, onPress, children }) => {
    const touchableStyle = {
      ...style,
      transition: 'transform 0.2s ease',
      cursor: 'pointer'
    }

    return (
      <View
        style={touchableStyle}
        onClick={onPress}
        // onMouseOver={(e) => {
        //   if (e.currentTarget.style) {
        //     e.currentTarget.style.transform = 'scale(1.02)'
        //   }
        // }}
        // onMouseOut={(e) => {
        //   if (e.currentTarget.style) {
        //     e.currentTarget.style.transform = 'scale(1)'
        //   }
        // }}
      >
        {children}
      </View>
    )
  }

  return (
    <CustomTouchableOpacity style={styles.Container} key={user_id} onPress={navigateToGameCareer}>
      <View style={styles.LeftSection}>
        <View style={styles.RankSection}>{renderRank(skillScoreRank)}</View>
        <View style={styles.AvatarSection}>
          <GradientView style={styles.AvatarContainer}>
            <Image source={imageUrl} resizeMode="contain" style={styles.AvatarImage} />
          </GradientView>
          <Text style={styles.UserName}>{username || ''}</Text>
        </View>
        <Text style={styles.StateName}>{state || ''}</Text>
        <Text style={styles.SkillScore}>{skillScore}</Text>
      </View>
    </CustomTouchableOpacity>
  )
}

export const SearchListingCard = memo(ListingCard)
