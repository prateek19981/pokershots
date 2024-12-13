import React, { useMemo } from 'react'
import { CustomImageSource } from '@baazi-games/poker-shots/components'
import { SVGS } from '@baazi-games/poker-shots/assets'
import { palette } from 'app/theme/palette'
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
    rank,
    backgroundImage
  } = userDetails || {}

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <SafeAreaView>
        <View style={styles.container}>
          <SVGS.CircleGradientIcon imageSource={profilePicture} imageStyle={styles.profilePicture}/>
          <View style={styles.profileContainer}>
            <Text style={styles.username}>{username}</Text>
            <View style={styles.infoContainer}>
              <View style={styles.pill}>
                <Text style={styles.label}>
                  Skill Score:
                </Text>
                <Text style={styles.value}>{skillScore}</Text>
                <TriangleView size={15} color={palette.green65} direction={TriangleDirection.UP} />
              </View>
              <View style={styles.pill}>
                <Text style={styles.label}>
                  Rank:
                </Text>
                <Text style={styles.value}>{rank}</Text>
                <TriangleView size={15} color={palette.redD5} direction={TriangleDirection.DOWN} />
              </View>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}
