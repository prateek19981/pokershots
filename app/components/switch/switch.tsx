import React, { ForwardedRef, forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { TouchableOpacity, View } from 'react-native'

import Animated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { SwitchProps } from '../switch/switch.props'
import { styles } from './switch.styles'
import { CustomFastText } from '../custom-fast-text'
import { AppHaptics } from '../../utils/haptics'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { colors } from '../../theme/colors'

export interface SwitchRef {
  setValue: (value: boolean, shouldVibrate?: boolean) => void
}

const AnimatedSwitch: React.FunctionComponent<SwitchProps> = memo((props) => {
  const {
    value = false,
    onValueChange,
    thumbColor = colors.palette.whiteFF,
    disabled = false,
    activeTrackColor = colors.palette.green32,
    inActiveTrackColor = colors.palette.grey3C,
    thumbStyle,
    style,
    hitSlop = { top: 0, left: 0, right: 0, bottom: 0 },
    onToggle
  } = props

  const animatedValue = useSharedValue(value ? 1 : 0)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(animatedValue.value, [0, 1], [0, 20], Extrapolation.CLAMP)
      }
    ]
  }))

  const setValue = useCallback(
    (val: boolean, shouldVibrate = true) => {
      shouldVibrate && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Medium)
      animatedValue.value = withTiming(val ? 1 : 0, {
        duration: 150
      })
      onValueChange && onValueChange(val)
    },
    [animatedValue, onValueChange]
  )

  useEffect(() => {
    setValue(value)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const onPress = (): void => {
    if (onToggle) onToggle()
    setValue(!value)
  }

  return (
    <CustomTouchableOpacity
      {...props}
      style={[styles.Container, { backgroundColor: value ? activeTrackColor : inActiveTrackColor }, style]}
      onPress={onPress}
      activeOpacity={1}
      disabled={disabled}
      hitSlop={hitSlop}
    >
      <Animated.View style={[styles.Thumb, { backgroundColor: thumbColor }, thumbStyle, animatedStyle]} />
    </CustomTouchableOpacity>
  )
})

const SwitchInternal = forwardRef((props: SwitchProps, ref: ForwardedRef<SwitchRef>) => {
  const {
    value = false,
    onValueChange,
    thumbColor = colors.palette.whiteFF,
    disabled = false,
    activeTrackColor = colors.palette.green32,
    inActiveTrackColor = colors.palette.grey3C,
    toggleTextStyle,
    thumbStyle,
    style,
    hitSlop = { top: 0, left: 0, right: 0, bottom: 0 },
    onToggle,
    toggleTextValue
  } = props

  const switchRef = useRef<TouchableOpacity>(null)
  const currentStateRef = useRef<boolean>(value)

  const setColor = useRef(() => {
    switchRef.current?.setNativeProps({
      style: !currentStateRef.current
        ? { alignItems: 'flex-start', backgroundColor: inActiveTrackColor }
        : { alignItems: 'flex-end', backgroundColor: activeTrackColor }
    })
  }).current

  useEffect(() => {
    setColor()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const setValue = useCallback(
    (val: boolean, shouldVibrate = true) => {
      currentStateRef.current = val
      shouldVibrate && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Medium)
      setColor()
      onValueChange && onValueChange(currentStateRef.current)
    },
    [onValueChange, setColor]
  )

  useImperativeHandle(ref, () => ({ setValue }))

  useEffect(() => {
    currentStateRef.current !== value && setValue(value)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const onPress = useRef(() => {
    if (onToggle) onToggle()
    setValue(!currentStateRef.current)
  }).current

  return (
    <CustomTouchableOpacity
      ref={switchRef}
      {...props}
      style={[styles.Container, { backgroundColor: currentStateRef.current ? activeTrackColor : inActiveTrackColor }, style]}
      onPress={onPress}
      activeOpacity={1}
      disabled={disabled}
      hitSlop={hitSlop}
    >
      <CustomFastText style={[styles.ToggleText, toggleTextStyle]}>{toggleTextValue}</CustomFastText>
      <View style={[styles.Thumb, { backgroundColor: thumbColor }, thumbStyle]} />
    </CustomTouchableOpacity>
  )
})

const SwitchComponent = forwardRef((props: SwitchProps, ref: ForwardedRef<SwitchRef>) => {
  const { isShowAnimation = false, ...rest } = props

  switch (true) {
    case isShowAnimation:
      return <AnimatedSwitch {...rest} />
    default:
      return <SwitchInternal {...rest} ref={ref} />
  }
})

export const Switch = memo(SwitchComponent)
