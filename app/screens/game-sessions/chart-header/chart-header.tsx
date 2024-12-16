import React, { useState } from 'react'
import { View } from 'react-native'
import { Text, Switch, ButtonGroup, CheckBox } from '@rneui/base'
import { styles } from './chart-header.style'
import {MaterialCommunityIcons as Icon} from '@expo/vector-icons'
import { colors } from '@poker-shots/theme'

export const ProfitLossHeader = () => {
  const [isRupeeEnabled, setIsRupeeEnabled] = useState(false)
  const [isEVChartEnabled, setEVChartEnabled] = useState(false)
  const [selectedButtonIndex, setSelectedButtonIndex] = useState(0)

  const buttons = ['Sessions', 'Hands']

  const enableEVChart = () => {
    setEVChartEnabled(v => !v)
  }

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <View style={styles.row}>
            <Text style={styles.title}>
              Profit/Loss (Session wise)
            </Text>
            <Icon name="information-outline" size={20} color={colors.palette.grey909} />
          </View>
          <Text style={styles.subtitle}>1 Sep - Today</Text>
        </View>
        <View style={styles.switchContainer}>
          <Switch
            value={isRupeeEnabled}
            onValueChange={() => setIsRupeeEnabled(!isRupeeEnabled)}
            color={colors.palette.blue06}
          />
          <Icon name="currency-inr" size={18} color={colors.palette.blueC67} style={styles.icon} />
        </View>
      </View>

      {/* Toggle Buttons and EV Chart Option */}
      <View style={styles.bottomSection}>
        <ButtonGroup
          buttons={buttons}
          selectedIndex={selectedButtonIndex}
          onPress={(value) => setSelectedButtonIndex(value)}
          containerStyle={styles.buttonGroupContainer}
          buttonStyle={styles.toggleButton}
          selectedButtonStyle={styles.activeButton}
          textStyle={styles.buttonText}
          selectedTextStyle={styles.activeButtonText}
        />
        <View style={styles.evChartToggleContainer}>
          <Text style={styles.evChartText}>EV Chart</Text>
          <CheckBox checked={isEVChartEnabled} onPress={enableEVChart} containerStyle={styles.evChartCheckbox} />
        </View>
      </View>
    </View>
  )
}
