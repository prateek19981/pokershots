import React, { useMemo } from 'react'
import { SVGS } from '@poker-shots/assets'
import { CustomImageSource, ScreenHeader } from '@poker-shots/components'
import { palette } from '@poker-shots/theme'
import { View, Text, ImageBackground } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './profile-header.style'

interface ProfileCardProps {
  userDetails: Partial<{
    profilePicture: CustomImageSource
    username: string
    skillScore: number
    rank: string
    backgroundImage: CustomImageSource
    scoreDiff: number
  }>
}

enum TriangleDirection {
  UP,
  DOWN
}

interface TriangleProps {
  color?: string
  size?: number
  direction?: TriangleDirection
  edgeRadius?: number
}

export const TriangleView: React.FC<TriangleProps> = ({ color = '#000', size = 50, direction = TriangleDirection.UP, edgeRadius = 3 }) => {
  const isUp = direction === TriangleDirection.UP

  const triangleStyles = useMemo(() => ({
    borderBottomColor: isUp ? color : palette.transparent,
    borderTopColor: isUp ? palette.transparent : color,
    borderLeftWidth: size / 2,
    borderRightWidth: size / 2,
    borderBottomWidth: isUp ? size : 0,
    borderTopWidth: isUp ? 0 : size,
    borderRadius: edgeRadius
  }), [isUp, color, size, edgeRadius])

  return (
    <View
      style={[
        styles.triangle,
        triangleStyles
      ]}
    />
  )
}

export const ProfileHeader: React.FC<ProfileCardProps> = ({ userDetails }) => {
  const {
    profilePicture,
    username,
    skillScore,
    backgroundImage,
    scoreDiff
  } = userDetails || {}

  const arrowDirection = scoreDiff >= 0 ? TriangleDirection.UP : TriangleDirection.DOWN
  const arrowColour = scoreDiff >= 0 ? palette.green65 : palette.red4C

  return (
    <ImageBackground source={backgroundImage} style={styles.background} resizeMode='stretch'>
      <ScreenHeader title='' containerStyle={styles.headerContainerStyle} />
      <View style={styles.container}>
        <SVGS.CircleGradientIcon imageSource={profilePicture} imageStyle={styles.profilePicture} />
        <View style={styles.profileContainer}>
          <Text style={styles.username}>{username}</Text>
          <View style={styles.infoContainer}>
            <View style={styles.pill}>
              <Text style={styles.label}>
                Skill Score:
              </Text>
              <Text style={styles.value}>{skillScore}</Text>
              {scoreDiff !== 0
                && <TriangleView size={15} color={arrowColour} direction={arrowDirection} />
              }
            </View>
          </View>
        </View>
      </View>
    </ImageBackground>
  )
}
