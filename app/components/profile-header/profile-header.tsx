import React from 'react'
import { SVGS } from '@poker-shots/assets'
import { CustomImageSource, ScreenHeader } from '@poker-shots/components'
import { colors } from '@poker-shots/theme'
import { View, Text, ImageBackground, TouchableOpacity } from 'react-native'
import { styles } from './profile-header.style'
import { useNavigation } from '@react-navigation/native'
import { AppConfig } from '../../services/app-initialization'
import { ScreensMap } from '@poker-shots/constants'
import Animated, { useAnimatedStyle, interpolate, Extrapolation, SharedValue } from 'react-native-reanimated'
import { Device } from '@poker-shots/utils'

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
  height?: number
  handleLayout?: (event: any) => void
  scrollY: SharedValue<number>
}

interface TriangleProps {
  changeValue
}

export const HEADER_HEIGHT = (Device.isIOS ? 44 : 50) + Device.statusBarHeight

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

export const ProfileHeader: React.FC<ProfileCardProps> = ({ height = 0, handleLayout, userDetails, scrollY }) => {
  const heightWidthRatio = height / Device.screenWidth
  const width = Device.screenWidth
  const initialHeight = width * heightWidthRatio
  const topHeight = Device.isIOS ? Device.insetBottom + Device.insetTop : HEADER_HEIGHT

  const animatedStyle = useAnimatedStyle(() => {
    const newHeight = interpolate(
      scrollY.value,
      [0, initialHeight],
      [initialHeight, initialHeight - (height - topHeight)], // Shrink to 50%
      Extrapolation.CLAMP
    )

    return {
      height: newHeight,
      width: width
      // NO translateY, because top should stay in place
    }
  }, [initialHeight])

  const headerOpacityStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, initialHeight * 0.3], // Changed to use a percentage of initialHeight for smoother transition
      [0, 1],
      Extrapolation.CLAMP
    )
    return {
      opacity, // Added opacity property for smoother transition
      backgroundColor: colors.palette.darkBlue // Using the correct color from palette
    }
  })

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
    <Animated.View style={[styles.animatedContainer, animatedStyle]}>
      <ImageBackground source={backgroundImage} style={styles.background} resizeMode="stretch" onLayout={handleLayout}>
        {/** comment ScreenHeader when pokershot is from bottom tab bar */}
        <Animated.View style={headerOpacityStyle}>
          <ScreenHeader title="Pokershots" containerStyle={styles.headerContainerStyle} />
        </Animated.View>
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
                <View style={styles.arrowContainer}>
                  <SVGS.HeaderBackIcon height={16} width={16} fill={colors.palette.greyBDB} />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </Animated.View>
  )
}
