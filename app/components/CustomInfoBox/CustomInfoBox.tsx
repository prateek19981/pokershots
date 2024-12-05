import React from 'react'
import { View, StyleSheet, Text } from 'react-native'

interface InfoBoxProps {
  infoBoxTitle: string
  infoBoxValue: string
  infoBoxChipContent?: string
  isTopHand?: boolean
  height: number
  width: number
  backgroundColor: string
}

export const CustomInfoBox: React.FC<InfoBoxProps> = (props) => {
  const {
    infoBoxTitle,
    infoBoxValue,
    infoBoxChipContent,
    isTopHand,
    height,
    width,
    backgroundColor
  } = props
  const styles = StyleSheet.create({
    infoBox: {
      height: height,
      width: width,
      flexDirection: 'column',
      justifyContent: 'space-between',
      backgroundColor: backgroundColor,
      borderRadius: 16,
      paddingVertical: 20,
      paddingHorizontal: 16
    },
    value: {
      fontSize: 24,
      fontWeight: '800'
    },
    content: {
      fontSize: 14,
      flexDirection: 'row',
      justifyContent: 'space-between'
    }
  })

  return (
    <View style={styles.infoBox}>
      <View style={styles.content}>
        <Text>{infoBoxTitle}</Text>
        {infoBoxChipContent && <Text>{infoBoxChipContent}</Text>}
      </View>
      {isTopHand
        ? (
          <Text style={styles.value} />
        )
        : (
          <Text style={styles.value}>{infoBoxValue}</Text>
        )}
    </View>
  )
}
