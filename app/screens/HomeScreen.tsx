import React from 'react'
import { View, Text, Platform, StyleSheet, Button, ActivityIndicator, Dimensions } from 'react-native'
import { BarChart, Grid } from 'react-native-svg-charts'
import { useQuery } from '@tanstack/react-query'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { Api, fetchUsers } from '@baazi-games/poker-shots/services'
import { IconCard } from '@baazi-games/poker-shots/components'
import { useNavigation } from '@react-navigation/native'

interface CounterStateType {
  counter: number;
  increment: () => void;
  decrement: () => void;
}

const useCounterStore = create<CounterStateType>()(immer(
  (set) => ({
    counter: 0,
    increment: (() => {
      set(state => {
        state.counter++
      })
    }),
    decrement: (() => {
      set(state => {
        state.counter--
      })
    })
  })
))


// Define the user type
interface User {
  id: number;
  name: string;
  email: string;
}

// Screens
export const HomeScreen = () => {
  const { counter, increment, decrement } = useCounterStore()
  const navigation = useNavigation()
  const { data: users, isLoading, isError, error } = useQuery<GetUserResult>({
    queryKey: ['users'], 
    queryFn: fetchUsers
  })
  // Sample data for the chart
  const data = [50, 10, 40, 95, 85, 20, 35, 53, 24, 50]

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading users...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text>Error: {error.message}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <IconCard deckType={'classic'}
        cardType={'10H'} />
      <View style={styles.center}>
        <Text>{counter}</Text>
        <Button title='Decrement' onPress={decrement}/>
        <Button title='Increment' onPress={increment}/>
      </View>
      <Button title='Charts' onPress={() => navigation.navigate("Charts")}/>
      <Button title='Session Listing' onPress={() => navigation.navigate("EVCharts")} />
      {/* <BarChart
        style={styles.chart}
        data={data}
        svg={{ fill: 'rgba(134, 65, 244, 0.8)' }}
        contentInset={{ top: 30, bottom: 30 }}
        spacingInner={0.2} // Adjust space between bars
        animate={true}
      >
        <Grid />
      </BarChart> */}
      {/* <CustomLineChart /> */}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f9f9f9'
  },
  chart: {
    height: 200
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
})