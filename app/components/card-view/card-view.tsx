import React, { memo, useRef } from 'react'
import { Animated, View } from 'react-native'
import { CardViewProps } from './card-view.props'
import { shadow, styles } from './card-view.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

const DEFAULT_SPEED = 75
const SHADOW_RATIO = 1

const AnimatedCardView: React.FunctionComponent<CardViewProps> = memo((props) => {
  const { disabled, style, speed = DEFAULT_SPEED, shadowRatio = SHADOW_RATIO, disableTranslation = false, ...rest } = props

  const animated = useRef(new Animated.Value(1)).current

  const animatedShadow = Animated.multiply(animated, shadowRatio)

  const shadowActive = () => {
    Animated.timing(animated, {
      toValue: 1,
      duration: speed,
      useNativeDriver: false
    }).start(rest.onPress)
  }

  const shadowInActive = () => {
    Animated.timing(animated, {
      toValue: 0,
      duration: speed,
      useNativeDriver: false
    }).start()
  }

  const translateY = animated.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10]
  })

  return (
    <Animated.View
      style={[
        styles.Container,
        style,
        disabled ? styles.Disabled : shadow(animatedShadow),
        !disableTranslation && { transform: [{ translateY }] }
      ]}
    >
      <CustomTouchableOpacity activeOpacity={1} disabled={disabled} onPressIn={shadowInActive} onPressOut={shadowActive} {...rest} />
    </Animated.View>
  )
})

const TouchableCardView = (props: CardViewProps) => {
  const { style, ...rest } = props

  return <CustomTouchableOpacity style={[styles.ContainerWithShadow, style]} {...rest} />
}

const DefaultCardView = (props: CardViewProps) => {
  const { style, ...rest } = props

  return <View style={[styles.ContainerWithShadow, style]} {...rest} />
}

const CardViewWithoutShadow = (props: CardViewProps) => {
  const { style, ...rest } = props

  return <View style={style} {...rest} />
}

export const CardView: React.FunctionComponent<CardViewProps> = memo((props) => {
  const { isShowAnimation, isTouchable, hideShadow, ...rest } = props

  switch (true) {
    case isShowAnimation:
      return <AnimatedCardView {...rest} />

    case isTouchable:
      return <TouchableCardView {...rest} />

    case hideShadow:
      return <CardViewWithoutShadow {...rest} />

    default:
      return <DefaultCardView {...rest} />
  }
})
