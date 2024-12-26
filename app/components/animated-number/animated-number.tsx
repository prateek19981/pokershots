import React, { FC, memo, useCallback, useEffect, useRef } from 'react'
import { Animated, StyleProp, TextStyle, View, ViewStyle } from 'react-native'
import Reanimated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { CustomFastText } from '@poker-shots/components'

import { styles } from './animated-number.styles'
import AnimatedNode = Animated.AnimatedNode

interface AnimatedNumberProps {
  value: number | string
  height?: number
  duration?: number
  animateOnLoad?: boolean
  numberStyle?: StyleProp<TextStyle>
  decimalStyle?: StyleProp<TextStyle>
  containerStyle?: ViewStyle
  onAnimationFinished?: () => void
}

const numbers = Array(10)
  .fill(0)
  .map((_, i) => i)

interface INumberElementProps {
  value: number | string
  height: number | 'auto' | `${number}%` | AnimatedNode
  numberStyle: StyleProp<TextStyle>
  duration?: number
  animateOnLoad?: boolean
  onAnimationFinished: (() => void) | null
}

const NumberElement: FC<INumberElementProps> = (props) => {
  const { value, height, numberStyle, duration = 500, animateOnLoad = true, onAnimationFinished } = props

  const animatedValue = useSharedValue<number>(animateOnLoad ? 0 : +value, true)

  const animatedStyle = useAnimatedStyle(() => {
    const translateY = animatedValue.value * -height
    return {
      height,
      transform: [{ translateY }]
    }
  }, [])

  const startAnimation = useCallback((): void => {
    animatedValue.value = withTiming(+value, { duration }, (finished) => {
      if (finished && onAnimationFinished) {
        runOnJS(onAnimationFinished)()
      }
    })
  }, [value])

  useEffect(() => {
    startAnimation()
  }, [startAnimation])

  return (
    <Reanimated.View style={animatedStyle}>
      {numbers.map((number) => (
        <CustomFastText key={`${number}`} style={[styles.NumberText, numberStyle, { height }]}>
          {number}
        </CustomFastText>
      ))}
    </Reanimated.View>
  )
}

const AnimatedNumberComponent: FC<AnimatedNumberProps> = (props) => {
  const { value, height, duration, animateOnLoad, containerStyle, numberStyle, decimalStyle, onAnimationFinished } = props

  const animationEventSent = useRef(false)

  const valuesArray = String(value).split('')

  const finalHeight = height || containerStyle?.height || 50

  const onNumberUpdated = onAnimationFinished
    ? (): void => {
        if (!animationEventSent.current) {
          animationEventSent.current = true
          onAnimationFinished?.()
        }
      }
    : null

  useEffect(() => {
    animationEventSent.current = false
  }, [value])

  return (
    <View style={[styles.Container, containerStyle, { height: finalHeight }]}>
      {valuesArray.map((item, index) => {
        if (/[0-9]/.test(item)) {
          return (
            <NumberElement
              key={`${index}`}
              value={item}
              height={finalHeight}
              numberStyle={numberStyle}
              duration={duration}
              animateOnLoad={animateOnLoad}
              onAnimationFinished={onNumberUpdated}
            />
          )
        } else {
          const isCommaOrDecimal = [',', '.'].includes(item)
          return (
            <CustomFastText
              key={`${index}`}
              style={[isCommaOrDecimal ? decimalStyle || styles.DecimalCommaText : styles.NumberText, numberStyle]}
            >
              {item}
            </CustomFastText>
          )
        }
      })}
    </View>
  )
}

export const AnimatedNumber = memo(AnimatedNumberComponent, (prevProps, nextProps) => prevProps.value === nextProps.value)
