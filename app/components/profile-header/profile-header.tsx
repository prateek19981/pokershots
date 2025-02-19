import React from 'react'
import { SVGS } from '@poker-shots/assets'
import { CustomImageSource, ScreenHeader } from '@poker-shots/components'
import { colors } from '@poker-shots/theme'
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native'
import { styles } from './profile-header.style'
import { useNavigation } from '@react-navigation/native'
import { AppConfig } from '../../services/app-initialization'
import { ScreensMap } from '@poker-shots/constants'

interface ProfileCardProps {
  userDetails: Partial<{
    profilePicture: CustomImageSource
    username: string
    backgroundImage: CustomImageSource
    skillScore: number
    scoreDiff: number
    skillScoreRank: number
    rankDiff: number
  }>
}

interface TriangleProps {
  changeValue
}

export const TriangleView: React.FC<TriangleProps> = ({ changeValue }) => {
  if (changeValue > 0) {
    return <SVGS.RoundedTriangleIcon fill={colors.palette.green65} />
  } else if (changeValue < 0) {
    return <SVGS.RoundedTriangleIcon fill={colors.palette.redD5} style={styles.negativeChangeTriangle} />
  }
  return (
    <View style={styles.noChangeTriangleContainer}>
      <SVGS.RoundedTriangleIcon fill={colors.palette.orange} />
      <SVGS.RoundedTriangleIcon fill={colors.palette.orange} style={styles.noChangeTriangle} />
    </View>
  )
}

export const ProfileHeader: React.FC<ProfileCardProps> = ({ userDetails }) => {
  const { profilePicture, username, skillScore, backgroundImage, scoreDiff, skillScoreRank, rankDiff } = userDetails || {}

  const navigation = useNavigation()
  const navigateToGameCareer = () => {
    if (!AppConfig.partnerName) {
      navigation.navigate(ScreensMap.GameCareerMobile.name, {
        userData: { user_id: AppConfig.userId }
      })
    } else {
      navigation.navigate(AppConfig.extraConfig?.careerScreenName, { userId: AppConfig.userId, userName: username })
    }
  }

  return (
    <ImageBackground source={backgroundImage} style={styles.background} resizeMode="stretch">
      {/** comment ScreenHeader when pokershot is from bottom tab bar */}
      <ScreenHeader title="Pokershots" containerStyle={styles.headerContainerStyle} />
      <View style={styles.container}>
        <SVGS.CircleGradientIcon imageSource={profilePicture} imageStyle={styles.profilePicture} />
        <View style={styles.profileContainer}>
          <Text style={styles.username}>{username}</Text>
          <TouchableOpacity activeOpacity={0.7} style={styles.infoContainer} onPress={navigateToGameCareer}>
            <View style={styles.pill}>
              <>
                <Text style={styles.label}>POY Points:</Text>
                <Text style={styles.value}>{skillScore}</Text>
                <TriangleView changeValue={scoreDiff} />
              </>
              <View style={styles.seprator} />
              <>
                <Text style={styles.label}>Rank:</Text>
                <Text style={styles.value}>{skillScoreRank}</Text>
                <TriangleView changeValue={rankDiff} />
              </>
              <View style={styles.arrowContainer}>
                <SVGS.HeaderBackIcon height={16} width={16} fill={colors.palette.greyBDB} />
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  )
}
