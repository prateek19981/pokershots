import React from 'react'
import { View, StyleSheet, ScrollView } from 'react-native'
import { CustomLineChart } from 'app/components/CustomLineChart'
import { CustomBarChart } from 'app/components/CustomBarChart';

const dataset1 = [
    {
        data: [100, -300, 500, -1000, 600, -100, 800, -500, 900, -600, 200, -200, 300, 100],
        color: (opacity = 1) => `rgba(0, 0, 255, ${opacity})`, // Blue Line
        strokeWidth: 1,
    },
    {
        data: [0, 100, -200, -300, -400, 100, -100, 150, -250, -300, 50, 200, 30, 200],
        color: (opacity = 1) => `rgba(255, 0, 0, ${opacity})`, // Red Line
        strokeWidth: 1,
    },
];


const dataset2 = [
    {
        data: [100, -300, 500, -1000, 600, -100, 800, -500, 900, -600, 200, -200, 300, 100],
        color: (opacity = 1) => `rgba(0, 0, 255, 1)`, // Blue Line
        strokeWidth: 1,
    },
    {
        data: [0, 100, -200, -300, -400, 100, -100, 150, -250, -300, 50, 200, 30, 200],
        color: (opacity = 1) => `rgba(255, 0, 0, 1)`, // Red Line
        strokeWidth: 1,
    },
];

const dataset3= [
    {
        data: [90, 70, 60, 55, 50], // Bar Data
    },
]

const labels = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14']
const labels2 = ['1', '2', '3', '4', '5']

export const ChartsScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <CustomLineChart datasets={dataset1} labels={labels} withShadow={true} />
      <CustomBarChart  datasets={dataset3} labels={labels2} />
      <CustomLineChart datasets={dataset2} labels={labels} withShadow={false} dotRadius={'0'} strokeDashArray={'4 4'}/>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f9f9f9'
  },
})