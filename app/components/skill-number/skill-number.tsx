import React, { FC } from 'react'
import { StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import { Device } from '@poker-shots/utils'
import { AnimatedNumber } from '../animated-number'
import { CustomFastText } from '@poker-shots/components'
import { styles } from './skill-number.styles'
import { LinearGradient } from 'expo-linear-gradient'
import { colors } from '@poker-shots/theme'

const NumberHeightAdd = Device.isIOS ? 4 : 8

export enum ESkillScorePlayerType {
  SELF = 0,
  OPPONENT = 1,
  GENERIC = 2
}

interface SkillNumberProps {
  skillScore: number
  playerType: ESkillScorePlayerType
  animateOnLoad?: boolean
  duration?: number
  containerStyle?: StyleProp<ViewStyle>
  textContainerStyle?: StyleProp<ViewStyle>
  textStyle?: TextStyle
}

export const SkillNumber: FC<SkillNumberProps> = (props) => {
  const {
    skillScore,
    playerType,
    containerStyle,
    textContainerStyle,
    textStyle,
    animateOnLoad = true,
    duration = 500
  } = props
  const isSkillScoreLoading =  skillScore < 0
  const skillScoreChars = (isSkillScoreLoading ? '---' : String(skillScore || 0)?.padStart(3, '0'))?.split('')
  let numberHeight: number = (styles?.SkillScoreText?.fontSize || 16) + NumberHeightAdd
  if (textStyle?.fontSize) {
    numberHeight = textStyle.fontSize + NumberHeightAdd
  }
  return (
    <LinearGradient
      style={[
        styles.SkillScoreContainer,
        containerStyle,
        playerType === ESkillScorePlayerType.SELF && styles.SkillScoreContainerSelf,
        playerType === ESkillScorePlayerType.OPPONENT && styles.SkillScoreContainerOpponent
      ]}
      colors={[colors.palette.blue040F, colors.palette.blue0E27]}
      useAngle={true}
      angle={180}
    >
      {skillScoreChars.map((char, index) => (
        <View
          key={`skill-score-char-${char}-index-${index}`}
          style={[
            styles.SkillScoreTextContainer,
            textContainerStyle
          ]}
        >
          {
            isSkillScoreLoading
              ? <CustomFastText style={[styles.SkillScoreText, textStyle]} ellipsizeMode={'tail'}>{char}</CustomFastText>
              : (
                <AnimatedNumber
                  value={char}
                  numberStyle={[styles.SkillScoreText, textStyle]}
                  height={numberHeight}
                  animateOnLoad={animateOnLoad}
                  duration={duration}
                />
              )
          }
        </View>
      ))}
    </LinearGradient>
  )
}
