import React from 'react'
import { Text, TouchableWithoutFeedback, View } from 'react-native'
import { styles } from './home-detail-card.style'
import { DetailCardBanner } from '../DetailCardBanner'
import { CustomImageSource } from '../custom-image'
import { colors } from '@poker-shots/theme'
import Icon from '@expo/vector-icons/EvilIcons'
import { Device } from '@poker-shots/utils'
import { BannerCard } from './banner-card'
import { CustomInfoBox, InfoBoxItemInterface } from '../CustomInfoBox'

interface ICustomInfoBoxData {
  title?: string
  value?: any
  chipContent?: string
  isTopHand?: boolean
  backgroundColor: string
  isDecorator?: boolean
}

interface IHomeDetailCardProps {
  period?: string
  timePlayed?: string
  infoBoxes: InfoBoxItemInterface[]
  onPress?: () => void
  showFullCard?: boolean
  bannerTitle?: string
  bannerSubTitle?: string
  bannerImage?: CustomImageSource
  customStyle?: any
  customWidth?: number
}

const INFO_BOXES = [
  {
    title: 'Sessions Played',
    value: '443',
    backgroundColor: colors.palette.purpleAFF,
    height: 100,
    width: (Device.screenWidth - 80) / 2
  },
  {
    title: 'Top Hand',
    value: '',
    chipContent: '+23K',
    isTopHand: true,
    backgroundColor: colors.palette.green9B0,
    height: 100,
    width: (Device.screenWidth - 80) / 2
  },
  {
    title: 'Hands Played',
    value: '3.5K+',
    backgroundColor: colors.palette.yellowFAF,
    height: 100,
    width: (Device.screenWidth - 80) / 2
  },
  {
    title: 'Win Rate',
    value: '-38.5BB',
    backgroundColor: colors.palette.redFFC,
    height: 100,
    width: (Device.screenWidth - 80) / 2
  }
]

export const HomeDetailCard: React.FC<IHomeDetailCardProps> = ({
  timePlayed = '2232 Minutes',
  infoBoxes = INFO_BOXES,
  onPress,
  showFullCard = true,
  bannerTitle = '',
  bannerSubTitle = '',
  bannerImage
}) => (
  <TouchableWithoutFeedback onPress={onPress}>
    <View style={[styles.detailsContainer, !showFullCard && styles.containerWithoutStyles]}>
      {!!showFullCard && (
        <View style={styles.detailCardHeader}>
          <Text>Time Played</Text>
          <Icon name={'chevron-right'} size={20} color={colors.palette.black} />
        </View>
      )}
      {!!showFullCard && (
        <View>
          <Text style={styles.heading}>{timePlayed}</Text>
        </View>
      )}
      <CustomInfoBox infoBoxes={infoBoxes} customInfoBoxesContainerStyle={styles.ChildBox} />
      {!!showFullCard && <DetailCardBanner bannerTitle={bannerTitle} bannerSubTitle={bannerSubTitle} bannerImage={bannerImage} />}
    </View>
  </TouchableWithoutFeedback>
)
