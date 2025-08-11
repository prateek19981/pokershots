import { SVGS } from '@poker-shots/assets'
import React from 'react'
import { View, Text } from 'react-native'
import { styles } from './history-list.styles'
import { colors } from '@poker-shots/theme'
import { useSenseiHistoryStore } from '../../../../store/sensei-history-store'
import { CustomTouchableOpacity } from '@poker-shots/components'

const RegularChatCard = ({ data }: any) => {
  const { setExpandHistory, setHistoryItem } = useSenseiHistoryStore()
  const handleExpand = () => {
    setExpandHistory(true)
    setHistoryItem(data)
  }
  return (
    <CustomTouchableOpacity style={styles.RegularChatCard} onPress={handleExpand}>
      <View style={styles.ListItemLeft}>
        <SVGS.HistoryChatQuestion />
        <View style={styles.ChatCardView}>
          <Text style={styles.Question} numberOfLines={2} ellipsizeMode="tail">
            {data.question}
          </Text>
          <Text style={styles.Time}>{data.question_ask_time}</Text>
        </View>
      </View>
      <View>
        <SVGS.RightArrowIcon width={24} height={24} fill={colors.palette.blue04} />
      </View>
    </CustomTouchableOpacity>
  )
}

export default RegularChatCard
