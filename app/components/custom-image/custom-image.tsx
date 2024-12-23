import { AppInitialization } from '@poker-shots/services';
import React, { forwardRef, memo } from 'react'
import { ImageStyle, StyleProp, ViewProps, Image } from 'react-native'
// import { Image } from 'expo-image'

export type CustomImageSource = { uri: string } | number

export interface OnLoadEvent {
  nativeEvent: { width: number; height: number }
}

export interface OnProgressEvent {
  nativeEvent: { loaded: number; total: number }
}

export declare type ResizeMode = 'contain' | 'cover' | 'stretch' | 'center'

export interface CustomImageProps extends ViewProps {
  ref?: React.Ref<any>
  source: CustomImageSource | string | null | undefined
  contentFit?: ResizeMode | 'fill'
  resizeMode?: ResizeMode
  tintColor?: number | string
  testID?: string
  style?: ImageStyle | StyleProp<ImageStyle> | (ImageStyle | undefined)[]

  onLoadStart?(): void
  onProgress?(event: OnProgressEvent): void
  onLoad?(event: OnLoadEvent): void
  onError?(): void
  onLoadEnd?(): void
}

const getResizeMode = (contentFit: ResizeMode | 'fill'): ResizeMode => {
  if (contentFit === 'fill') {
    return 'stretch'
  }
  return contentFit
}

const CustomImageComponent = forwardRef((props: CustomImageProps, ref: React.Ref<any>) => {
  const {
    source,
    onLoadStart,
    onLoad,
    onError,
    onLoadEnd,
    contentFit = 'cover',
    resizeMode,
    style,
    ...rest
  } = props

  if (!source) return null

  // Using parent's custom image component with fast-image
  if (AppInitialization.components?.CustomImage) {
    const CustomImage = AppInitialization.components?.CustomImage
    return <CustomImage
      {...rest}
      // ref={ref}
      source={source}
      style={style}
      resizeMode={resizeMode || getResizeMode(contentFit)}
      onLoadStart={onLoadStart}
      onLoad={onLoad}
      onError={onError}
      onLoadEnd={onLoadEnd}
    />
  }

  return (
    <Image
      {...rest}
      // ref={ref}
      source={source}
      style={style}
      resizeMode={resizeMode || getResizeMode(contentFit)}
      onLoadStart={onLoadStart}
      onLoad={onLoad}
      onError={onError}
      onLoadEnd={onLoadEnd}
    />
  )
})

CustomImageComponent.displayName = 'CustomImage'

export const CustomImage = memo(CustomImageComponent)