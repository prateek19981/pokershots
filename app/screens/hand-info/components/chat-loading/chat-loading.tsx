import React, { useEffect, useRef } from 'react'
import { View, Animated, StyleSheet } from 'react-native'

const PulsatingDot = () => {
  const scaleAnim = useRef(new Animated.Value(1)).current

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.5, // Increase size
          duration: 100,
          useNativeDriver: true
        }),
        Animated.timing(scaleAnim, {
          toValue: 1, // Shrink back
          duration: 100,
          useNativeDriver: true
        })
      ])
    ).start()
  }, [])

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          transform: [{ scale: scaleAnim }]
        }
      ]}
    />
  )
}

const styles = StyleSheet.create({
  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: 'black'
  }
})

export default PulsatingDot