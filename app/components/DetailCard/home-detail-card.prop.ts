import { StyleProp, ViewStyle } from 'react-native'
import { InfoBoxItemInterface } from '../CustomInfoBox/custom-info-box-overview.web'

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
}
