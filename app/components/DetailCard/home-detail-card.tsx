import React from 'react'
import { Text, TouchableWithoutFeedback, View } from 'react-native'
import { styles } from './home-detail-card.style'
import { Device } from 'app/utils/device'
import { CustomInfoBox } from '../CustomInfoBox'
import { DetailCardBanner } from '../DetailCardBanner'
import { CustomImageSource } from '../custom-image'
import { colors } from 'app/theme/colors'
import Icon from '@expo/vector-icons/EvilIcons'

interface ICustomInfoBoxData {
  title: string
  value: string
  chipContent?: string
  isTopHand?: boolean
  backgroundColor: string
}

interface IHomeDetailCardProps {
  period?: string
  timePlayed?: string
  infoBoxes: ICustomInfoBoxData[]
  onPress?: () => void
  showHeader?: boolean
  bannerTitle: string
  bannerSubTitle: string
  bannerImage: CustomImageSource
  customStyle?: any
  customWidth?: number
}

const INFO_SUPMMARY = [
  {
    title: 'Sessions Played',
    value: '443',
    backgroundColor: '#CBCAFF'
  },
  {
    title: 'Top Hand',
    value: '',
    chipContent: '+23K',
    isTopHand: true,
    backgroundColor: '#ADE9B0'
  },
  {
    title: 'Hands Played',
    value: '3.5K+',
    backgroundColor: '#FAF0D0'
  },
  {
    title: 'Win Rate',
    value: '-38.5BB',
    backgroundColor: '#FFCBD1'
  }
]

export const HomeDetailCard: React.FC<IHomeDetailCardProps> = ({
  period,
  timePlayed = '2232 Minutes',
  infoBoxes = INFO_SUPMMARY,
  onPress,
  showHeader = true,
  bannerTitle = '',
  bannerSubTitle = '',
  bannerImage,
  customWidth = 0,
  customStyle = {}
}) => (
  <TouchableWithoutFeedback onPress={onPress}>
    <View style={[styles.detailsContainer, !showHeader && styles.containerWithoutStyles, customStyle && customStyle]}>
      {!!showHeader ? (
        <View style={styles.detailCardHeader}>
          <Text>Time Played</Text>
          <Icon name={'chevron-right'} size={20} color={colors.palette.black} />
        </View>
      ) : null}
      {!!showHeader ? (
        <View>
          <Text style={styles.heading}>{timePlayed}</Text>
        </View>
      ) : null}
      <View style={styles.childBox}>
        {infoBoxes.map((box, index) => (
          <CustomInfoBox
            key={index}
            infoBoxTitle={box.title}
            infoBoxValue={box.value}
            infoBoxChipContent={box.chipContent}
            isTopHand={box.isTopHand}
            height={100}
            width={customWidth || (Device.screenWidth - 80) / 2}
            backgroundColor={box.backgroundColor}
          />
        ))}
        {!!showHeader && <DetailCardBanner bannerTitle={bannerTitle} bannerSubTitle={bannerSubTitle} bannerImage={bannerImage} />}
      </View>
    </View>
  </TouchableWithoutFeedback>
)
