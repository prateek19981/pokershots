import React from 'react'
import { Text } from 'react-native'
import { View } from 'react-native'
import { styles } from './history-header.styles'

const HistoryHeader = ({ date = '12 March 2025' }: any) => {
  function getDayStatus(dateString) {
    const inputDate = new Date(dateString)
    const today = new Date()
    const yesterday = new Date()
    yesterday.setDate(today.getDate() - 1)

    const isSameDay = (d1, d2) => d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate()

    if (isSameDay(inputDate, today)) return 'Today'
    if (isSameDay(inputDate, yesterday)) return 'Yesterday'
    return dateString
  }
  return (
    <View style={styles.Container}>
      <Text style={styles.Title}>{getDayStatus(date)}</Text>
    </View>
  )
}

export default HistoryHeader
