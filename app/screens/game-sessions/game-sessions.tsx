import { Header } from '@baazi-games/poker-shots/components'
import React from 'react'
import { View, Text, FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './game-sessions.style'

interface GameSession {
  id: string
  title: string
  status: string
}

const dummyData: GameSession[] = [
  { id: '1', title: 'Session 1', status: 'Active' },
  { id: '2', title: 'Session 2', status: 'Completed' },
  { id: '3', title: 'Session 3', status: 'Pending' },
]

export const GameSessions: React.FC = () => {
  const renderSession = ({ item }: { item: GameSession }) => (
    <View style={styles.sessionItem}>
      <Text style={styles.sessionTitle}>{item.title}</Text>
      <Text style={styles.sessionStatus}>{item.status}</Text>
    </View>
  )

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Header title={"Game Sessions"}
        leftComponent
        rightComponent />
      <View style={styles.container}>
        <FlatList
          data={dummyData}
          renderItem={renderSession}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
        
      </View>
    </SafeAreaView>
  )
}
