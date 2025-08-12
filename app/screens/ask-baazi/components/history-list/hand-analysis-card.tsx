import React from 'react'
import { View, Text } from 'react-native'
import { styles } from './history-list.styles'
import { SVGS } from '@poker-shots/assets'
import { colors } from '@poker-shots/theme'
import { CustomTouchableOpacity } from '@poker-shots/components'
import { useSenseiHistoryStore } from '../../../../store/sensei-history-store'
import { createGAEvent, GA_EVENT_NAMES } from '../../../../utils/ga-events'

const HandAnalysisCard = ({ data }: any) => {
  const { setExpandHistory, setHistoryItem } = useSenseiHistoryStore()
  const handleExpand = () => {
    createGAEvent(GA_EVENT_NAMES.SENSEI_HISTORY_ITEM_CLICKED, { screenName: 'AskBaaziHistoryScreen' })
    setExpandHistory(true)
    setHistoryItem(data)
  }

  return (
    <CustomTouchableOpacity style={styles.RegularChatCard} onPress={handleExpand}>
      <View style={styles.ListItemLeft}>
        <SVGS.HistoryHandAnalysis />
        <View style={styles.ChatCardView}>
          <Text style={styles.Question}>Hand Analysis</Text>
          <Text style={styles.Time}>{data.question_ask_time}</Text>
        </View>
      </View>
      <View style={styles.ListItemRight}>
        <View style={styles.ChatCardView}>
          <Text
            style={{
              color: data.profit_loss > 0 ? colors.palette.green036 : colors.palette.redD5,
              fontWeight: 'bold',
              fontSize: 14
            }}
          >
            {`${Math.trunc(data.profit_loss)}`}
            <Text
              style={{
                color: data.profit_loss > 0 ? colors.palette.green036 : colors.palette.redD5,
                fontWeight: '500',
                fontSize: 11
              }}
            >
              {`(${data.profit_loss_bb})`}
            </Text>
          </Text>
          <Text style={styles.ProfitLossText}>Profit/Loss</Text>
        </View>
        <SVGS.RightArrowIcon width={24} height={24} fill={colors.palette.blue04} />
      </View>
    </CustomTouchableOpacity>
  )
}

export default HandAnalysisCard
