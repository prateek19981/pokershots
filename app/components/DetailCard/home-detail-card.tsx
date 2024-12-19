import React from 'react'
import { Text, TouchableWithoutFeedback, View } from 'react-native'
import { styles } from './home-detail-card.style'
import { CustomInfoBox } from '../CustomInfoBox'
import { DetailCardBanner } from '../DetailCardBanner'
import { CustomImageSource } from '../custom-image'
import { colors } from '@poker-shots/theme'
import Icon from '@expo/vector-icons/EvilIcons'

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
  infoBoxes: ICustomInfoBoxData[]
  onPress?: () => void
  showFullCard?: boolean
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
    backgroundColor: '#FAF0D0',
    isDecorator: true
  },
  {
    title: 'Win Rate',
    value: '-38.5BB',
    backgroundColor: '#FFCBD1'
  }
]

export const HomeDetailCard: React.FC<IHomeDetailCardProps> = ({
  timePlayed = '2232 Minutes',
  infoBoxes = INFO_SUPMMARY,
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
      <View style={styles.childBox}>
        {infoBoxes.map((box, index) => (
          <CustomInfoBox
            key={index}
            infoBoxTitle={box.title}
            infoBoxValue={box.value}
            infoBoxChipContent={box.chipContent}
            isTopHand={box.isTopHand}
            isDecorator={box.isDecorator}
            height={100}
            width={'47%'}
            backgroundColor={box.backgroundColor}
          />
        ))}
        {!!showFullCard && <DetailCardBanner bannerTitle={bannerTitle} bannerSubTitle={bannerSubTitle} bannerImage={bannerImage} />}
      </View>
    </View>
  </TouchableWithoutFeedback>
)
