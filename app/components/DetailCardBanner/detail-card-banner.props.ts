import { StyleProp, TextStyle } from 'react-native'
import { CustomImageSource } from '../custom-image'

export interface IDetailCardBannerProps {
  bannerTitle?: string
  bannerSubTitle?: string
  bannerImage?: CustomImageSource
  showCheckoutButtonInBanner?: boolean
  customBannerSubTitleStyle?: StyleProp<TextStyle>
  customBannerImageStyle?: any
  onPressBanner?: () => void
  currentIndex?: number
  totalBanners?: number
  onPaginationDotPress?: (index: number) => void
  isTournament?: boolean
  tournamentTitle?: string
  tournamentSubTitle?: string
  tournamentPrize?: string
  position?: any
  currentBannerPostionTitle?: string
  customBannerTitleStyle?: any
  onPrevBanner?: any
  onNextBanner?: any
  customBannerContainerHeight?: any
  customBannerContent?: any
}
