import { CustomImageSource } from '../custom-image'
import { FlashListProps } from '@shopify/flash-list/src/FlashListProps'
import { JSX } from 'react'
import { StyleProp, ViewStyle } from 'react-native'

export interface CustomFlashListProps extends FlashListProps<any> {
  isRefreshing?: boolean
  isLoading?: boolean
  containerStyle?: StyleProp<ViewStyle>
  listHeight?: number
  listWidth?: number
  emptyListTitle?: string
  emptyListMessage?: string
  emptyListImage?: CustomImageSource
  loaderComponent?: JSX.Element | null
}
