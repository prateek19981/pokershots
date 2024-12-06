import React from 'react'
import { View, Text, TouchableWithoutFeedback } from 'react-native'
import { styles } from './home-detail-card.style'
import { Device } from 'app/utils/device'
import { BannerCard } from './banner-card'
import { CustomInfoBox } from '../CustomInfoBox'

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
  showHeader = true
}) => (
  <TouchableWithoutFeedback onPress={onPress}>
    <View style={[styles.detailsContainer, !showHeader && styles.containerWithoutStyles]}>
      {!!showHeader && <View>
        <Text>Time Played</Text>
      </View>}
      {!!showHeader && <View>
        <Text style={styles.heading}>{timePlayed}</Text>
      </View>}
      <View style={styles.childBox}>
        {infoBoxes.map((box, index) => (
          <CustomInfoBox
            key={index}
            infoBoxTitle={box.title}
            infoBoxValue={box.value}
            infoBoxChipContent={box.chipContent}
            isTopHand={box.isTopHand}
            height={100}
            width={(Device.screenWidth - 80) / 2}
            backgroundColor={box.backgroundColor}
          />
        ))}
      </View>
      {!!showHeader && <BannerCard />}
    </View>
  </TouchableWithoutFeedback>
)
