import React, { useState } from 'react'
import { View } from 'react-native'
import { Text, Switch, CheckBox, Button } from '@rneui/base'
import { styles } from './chart-header.style'
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'
import { colors } from '@poker-shots/theme'

export const ButtonTypes = {
  sessions: 'sessions',
  hands: 'hands'
} as const

interface IProfitLossHeader {
  isTournament: boolean
}

export const ProfitLossHeader = (props: IProfitLossHeader) => {
  const { isTournament } = props
  const [isRupeeEnabled, setIsRupeeEnabled] = useState(false)
  const [isEVChartEnabled, setEVChartEnabled] = useState(false)
  const [selectedButton, setSelectedButton] = useState<keyof typeof ButtonTypes>(ButtonTypes.sessions)

  const buttons = ['Sessions', 'Hands']

  const enableEVChart = () => {
    setEVChartEnabled((v) => !v)
  }

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <View style={styles.row}>
            <Text style={styles.title}>Profit/Loss (Session wise)</Text>
            <Icon name="information-outline" size={20} color={colors.palette.grey909} />
          </View>
          <Text style={styles.subtitle}>1 Sep - Today</Text>
        </View>
        <View style={styles.switchContainer}>
          <Switch value={isRupeeEnabled} onValueChange={() => setIsRupeeEnabled(!isRupeeEnabled)} color={colors.palette.blue06} />
          <Icon name="currency-inr" size={18} color={colors.palette.blueC67} style={styles.icon} />
        </View>
      </View>

      {/* Toggle Buttons and EV Chart Option */}
      <View style={styles.bottomSection}>
        {!isTournament
          ? (
            <View style={styles.buttonGroupContainer}>
              <Button
                title="Sessions"
                type="clear"
                disabled={selectedButton == ButtonTypes.sessions}
                style={[styles.toggleButton, selectedButton == ButtonTypes.sessions && styles.activeButton]}
                titleStyle={styles.buttonText}
                disabledStyle={styles.disabledButton}
                disabledTitleStyle={styles.disabledButtonText}
                onPress={(value) => setSelectedButton(ButtonTypes.sessions)}
              />
              <Button
                title="Hands"
                type="clear"
                disabled={selectedButton == ButtonTypes.hands}
                style={[styles.toggleButton, selectedButton == ButtonTypes.hands && styles.activeButton]}
                titleStyle={styles.buttonText}
                disabledStyle={styles.disabledButton}
                disabledTitleStyle={styles.disabledButtonText}
                onPress={(value) => setSelectedButton(ButtonTypes.hands)}
              />
            </View>
          )
          : null}
        {/* {!isTournament ? (
          <View style={styles.evChartToggleContainer}>
            <Text style={styles.evChartText}>EV Chart</Text>
            <CheckBox checked={isEVChartEnabled} onPress={enableEVChart} containerStyle={styles.evChartCheckbox} />
          </View>
        ) : null} */}
      </View>
    </View>
  )
}
