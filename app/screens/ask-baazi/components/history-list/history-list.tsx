import React from 'react'
import { View } from 'react-native'
import { styles } from './history-list.styles'
import RegularChatCard from './regular-chat-card'
import HandAnalysisCard from './hand-analysis-card'

const HistoryList = ({ historyItems }: any) => (
  <>
    <View style={styles.Container}>
      {historyItems.map((item: any) =>
        item.is_hand_analyze ? <HandAnalysisCard key={item.id} data={item} /> : <RegularChatCard key={item.id} data={item} />
      )}
    </View>
  </>
)
export default HistoryList
