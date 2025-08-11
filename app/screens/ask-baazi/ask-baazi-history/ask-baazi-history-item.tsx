import React from 'react'
import { View } from 'react-native'
import HistoryHeader from '../components/history-header/history-header'
import HistoryList from '../components/history-list/history-list'

const AskBaaziHistoryItem = ({ data }: any) => (
  <View>
    <HistoryHeader date={data.date} />
    <HistoryList historyItems={data.messages} />
  </View>
)

export default AskBaaziHistoryItem
