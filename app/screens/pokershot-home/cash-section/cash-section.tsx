import React, { useState } from 'react'
import { View, FlatList, GestureResponderEvent } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { HomeDetailCard } from 'app/components/DetailCard'
import { DateSelection } from '../date-selection/data-selection'
import { ScreensMap } from 'app/navigation/routes.constants'
import { styles } from './cash-section.style'
import { getImage } from 'app/assets/images'

type Section = {
  type: string
  label: string
}

type CashComponentSectionProps = {
  sections: Section[]
}

const INFO_SUMMARY = [
  { title: 'Sessions Played', value: '443', backgroundColor: '#CBCAFF' },
  { title: 'Top Hand', value: '', chipContent: '+23K', isTopHand: true, backgroundColor: '#ADE9B0' },
  { title: 'Hands Played', value: '3.5K+', backgroundColor: '#FAF0D0' },
  { title: 'Win Rate', value: '-38.5BB', backgroundColor: '#FFCBD1' }
]

const CURRENT_CARD_BANNER = {
  title: 'Supreme Hand',
  subTitle: 'Won Big hand this week',
  image: 'supreme_hand'
}

const LAST_CARD_BANNER = {
  title: 'Won Mega Splash',
  subTitle: "That's a mega win!",
  image: 'mega_splash'
}

export const CashComponentSection: React.FC<CashComponentSectionProps> = ({ sections }) => {
  const [isWeekly, setIsWeekly] = useState(false)
  const navigation = useNavigation()

  const togglePeriod = (event: GestureResponderEvent) => setIsWeekly((prev) => !prev)

  const navigateToSessionDetails = () => navigation.navigate(ScreensMap.GameSessions.name)

  const renderSection = ({ item }: { item: Section }) => {
    const period = isWeekly ? 'Month' : 'Week'

    if (item.type === 'CURRENT_COMPONENT') {
      return (
        <View style={styles.SummaryContainer}>
          <DateSelection />
          <HomeDetailCard
            period={period}
            onPress={navigateToSessionDetails}
            infoBoxes={INFO_SUMMARY}
            bannerTitle={CURRENT_CARD_BANNER.title}
            bannerSubTitle={CURRENT_CARD_BANNER.subTitle}
            bannerImage={getImage(CURRENT_CARD_BANNER.image)}
          />
        </View>
      )
    }

    if (item.type === 'LAST_COMPONENT') {
      return (
        <View style={styles.SummaryContainer}>
          <DateSelection isLast={true} />
          <HomeDetailCard
            period={period}
            onPress={navigateToSessionDetails}
            infoBoxes={INFO_SUMMARY}
            bannerTitle={LAST_CARD_BANNER.title}
            bannerSubTitle={LAST_CARD_BANNER.subTitle}
            bannerImage={getImage(LAST_CARD_BANNER.image)}
          />
        </View>
      )
    }

    return null
  }

  return (
    <View>
      <FlatList data={sections} renderItem={renderSection} keyExtractor={(item, index) => `${index}_${item.label}`} />
    </View>
  )
}
