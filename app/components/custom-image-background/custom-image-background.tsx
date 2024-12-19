import React, { Ref, JSX } from 'react'
import { StyleProp, StyleSheet, View, ImageStyle} from 'react-native'
import Reanimated from 'react-native-reanimated'
import { CustomImage, CustomImageProps } from '../custom-image'

export interface CustomImageBackgroundProps extends CustomImageProps {
  children: React.ReactNode
  viewRef?: Ref<View>
  style: StyleProp<ImageStyle> | (ImageStyle | undefined)[]
  imageStyle?: StyleProp<ImageStyle>
  imageRef?: React.Ref<any>
}

export const CustomImageBackground = (props: CustomImageBackgroundProps): JSX.Element => {
  const { children, style, imageStyle, viewRef, imageRef, ...rest } = props

  return (
    <View accessibilityIgnoresInvertColors={true} style={style} ref={viewRef}>
      <CustomImage
        {...rest}
        ref={imageRef}
        style={[StyleSheet.absoluteFill, style ? { width: style.width, height: style.height } : null, imageStyle]}
      />
      {children}
    </View>
  )
}

export const CustomReanimatedImageBackground = (props: CustomImageBackgroundProps): JSX.Element => {
  const { children, style, imageStyle, viewRef, imageRef, ...rest  } = props

  return (
    <Reanimated.View accessibilityIgnoresInvertColors={true} style={style} ref={viewRef}>
      <CustomImage
        {...rest}
        ref={imageRef}
        style={[StyleSheet.absoluteFill, style ? { width: style.width, height: style.height } : null, imageStyle]}
      />
      {children}
    </Reanimated.View>
  )
}
