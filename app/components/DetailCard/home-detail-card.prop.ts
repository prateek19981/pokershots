import { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { InfoBoxItemInterface } from '../CustomInfoBox/custom-info-box-overview.web'
import { CustomImageSource } from '../custom-image'

export interface IHomeDetailCardProps {
  period?: string
  timePlayed?: {
    days: number
    hours: number
    minutes: number
  }
  infoBoxes: InfoBoxItemInterface[]
  onPress?: () => void
  showTimePlayed?: boolean
  shadow?: boolean
  customStyle?: any
  customWidth?: number
  showHomeDetailsContainer?: boolean
  showCheckoutButtonInBanner?: boolean
  customHomeDetailCardStyle?: StyleProp<ViewStyle>
  isWeb?: boolean
  boxContainerStyle?: StyleProp<ViewStyle>
  onPressBanner?: any
  isTournament?: boolean
  isLast?: boolean
  shouldShowHeader?: boolean
  handleInfoClick?: any
  shouldShowInfoIcon?: boolean
  data?: object
  visibleBanners?: any[]
  bannerData?: any[]
  showBanner?: boolean
  bannerTitle?: string
  bannerSubTitle?: string
  bannerImage?: CustomImageSource
  customBannerTitleStyle?: StyleProp<TextStyle>
  customBannerSubTitleStyle?: StyleProp<TextStyle>
  customBannerImageStyle?: StyleProp<ImageStyle>
}
