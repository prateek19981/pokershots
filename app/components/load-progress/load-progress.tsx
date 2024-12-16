import React from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { useTheme } from '@react-navigation/native'



import { LoadProgressProps } from './load-progress.props'
import { styles } from './load-progress.styles'
import { colors } from '@poker-shots/theme'

export const LoadProgress: React.FunctionComponent<LoadProgressProps> = (props) => {
 
  const { visible, absoluteCenter, containerStyle, message = 'Loading...' } = props


  return (
    <View style={[absoluteCenter ? styles.AbsoluteCenter : styles.Container, containerStyle]}>
      <View style={styles.AnimatedParentView}>
        <ActivityIndicator
          style={styles.ActivityIndicator}
          animating={visible}
          hidesWhenStopped={true}
          color={colors.palette.blue04}
          size="large"
        />
        <View style={styles.LoadingTextContainer}>
          <Text style={styles.LoadingText}>{message}</Text>
        </View>
      </View>
    </View>
  )
}
