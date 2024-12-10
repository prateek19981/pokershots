import React, { useState } from 'react'
import { View, FlatList, GestureResponderEvent } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { HomeDetailCard } from 'app/components/DetailCard'
import { DateSelection } from '../date-selection/data-selection'
import { ScreensMap } from 'app/navigation/routes.constants'
import { styles } from './cash-section.style'
import SupremeHand from './images/supreme-hand.webp'
import MegaSplash from './images/mega-splash.webp'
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
            bannerTitle="Supreme Hand"
            bannerSubTitle="Won Big hand this week"
            bannerImage={getImage('supreme_hand')}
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
            bannerTitle="Won Mega Splash"
            bannerSubTitle="That's a mega win!"
            bannerImage={getImage('mega_splash')}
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
