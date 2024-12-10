import { StyleProp, ViewStyle } from 'react-native'

interface HitSlopInterface{
  top: number,
  bottom: number,
  left: number,
  right: number
}

export interface SwitchProps {
  /**
   The value of the switch. If true the switch will be turned on.
   @default false
   */
  value?: boolean

  /**
   Invoked when the user tries to change the value of the switch. Receives
   the new value as an argument.
   */
  onValueChange?: (value) => void

  /**
   Color of the foreground switch grip.
   */
  thumbColor?: string

  /**
   If true the user won't be able to toggle the switch.
   @default false
   */
  disabled?: boolean

  /**
   * Color of the foreground when switch value is true.
   */
  activeTrackColor?: string

  /**
   * Color of the foreground when switch value is false.
   */
  inActiveTrackColor?: string

  /**
   * Style of the switch grip.
   */
  thumbStyle?: StyleProp<ViewStyle>

  /**
   * Style of the container.
   */
  style?: StyleProp<ViewStyle>

  /**
   * Style of toggle text.
   */
  toggleTextStyle?: StyleProp<ViewStyle>

  /**
   * Hit Slop of Touchable
   */
  hitSlop?: HitSlopInterface

  /**
   * onToggle for Switch
   */
  onToggle?: FunctionType

  isShowAnimation?: boolean

  toggleTextValue?: string
}
