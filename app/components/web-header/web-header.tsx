import React from 'react'
import styles  from './web-header.style'
import { View } from 'react-native'
import { SVGS } from '@poker-shots/assets'
import { colors } from '@poker-shots/theme'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { useNavigation } from '@react-navigation/native'

interface WebHeaderProps {
  title: string
  rightComponent?: React.ReactNode
  shouldSHowBackButton?: boolean
}

const WebHeader: React.FC<WebHeaderProps> = ({ title, rightComponent, shouldSHowBackButton }) => {
  const navigation = useNavigation()

  const onPressBackIcon = () => {
    navigation.goBack()
  }
  return (
    <div style={styles.PerformanceHeader}>
      <View style={styles.LeftHeader}>
        {shouldSHowBackButton && <CustomTouchableOpacity onPress={onPressBackIcon}>
          <SVGS.ArrowRight
            width={24}
            height={24}
            fill={colors.palette.white}
          />
        </CustomTouchableOpacity>}
        <h2  style={styles.performanceTitle}>{title}</h2>
      </View>
      {rightComponent && rightComponent}
    </div>
  )}

export default WebHeader