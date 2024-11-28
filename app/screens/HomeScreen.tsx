import React from 'react'
import { View, Text, Platform, StyleSheet } from 'react-native'
import { BarChart, Grid } from 'react-native-svg-charts'

// Screens
export const HomeScreen = () => {
  // Sample data for the chart
  const data = [50, 10, 40, 95, 85, 20, 35, 53, 24, 50]

  return (
    <View style={styles.container}>
      <BarChart
        style={styles.chart}
        data={data}
        svg={{ fill: 'rgba(134, 65, 244, 0.8)' }}
        contentInset={{ top: 30, bottom: 30 }}
        spacingInner={0.2} // Adjust space between bars
        animate={true}
      >
        <Grid />
      </BarChart>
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
  }
})