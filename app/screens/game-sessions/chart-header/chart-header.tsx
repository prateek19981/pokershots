import React from 'react'
import { View } from 'react-native'
import { Text, Switch, Button } from '@rneui/base'
import { styles } from './chart-header.style'
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'
import { colors } from '@poker-shots/theme'
import {Tooltip} from '../../../components/tooltip'

export const ButtonTypes = {
  sessions: 'sessions',
  hands: 'hands'
} as const

interface IProfitLossHeader {
  isTournament: boolean
  isShowTypeButton: boolean
  toggleRupee: () => void
  isRupee: boolean
  type: keyof typeof ButtonTypes
  switchType: (value: keyof typeof ButtonTypes) => void
  dateRange: string
}

export const ProfitLossHeader = (props: IProfitLossHeader) => {
  const { isTournament, toggleRupee, isRupee, type, switchType, isShowTypeButton, dateRange } = props || {}

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <View style={styles.row}>
            <Text style={styles.title}>Profit/Loss (Session wise)</Text>
            <Tooltip
              skipAndroidStatusBar={true}
              pointerColor={colors.palette.white}
              containerStyle={styles.InfoView}
              backgroundColor={colors.palette.white}
              closeOnlyOnBackdropPress={true}
              overlayColor={colors.palette.transparent}
              popover={<Text
                style={styles.InfoText}
              >Jorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>}
            >
              <Icon name="information-outline" size={20} color={colors.palette.grey909} />
            </Tooltip>
          </View>
          <Text style={styles.subtitle}>{dateRange}</Text>
        </View>
        <View style={styles.switchContainer}>
          <Switch value={isRupee} onValueChange={toggleRupee} color={colors.palette.blue06} />
          {isRupee ? <Icon name="currency-inr" size={18} color={colors.palette.blueC67} style={styles.icon} /> : <Text style={styles.icon}>BB</Text>}
        </View>
      </View>

      {/* Toggle Buttons and EV Chart Option */}
      <View style={styles.bottomSection}>
        {!isTournament && isShowTypeButton
          ? (
            <View style={styles.buttonGroupContainer}>
              <Button
                title="Sessions"
                type="clear"
                disabled={type == ButtonTypes.sessions}
                style={[styles.toggleButton, type == ButtonTypes.sessions && styles.activeButton]}
                titleStyle={styles.buttonText}
                disabledStyle={styles.disabledButton}
                disabledTitleStyle={styles.disabledButtonText}
                onPress={(value) => switchType(ButtonTypes.sessions)}
              />
              <Button
                title="Hands"
                type="clear"
                disabled={type == ButtonTypes.hands}
                style={[styles.toggleButton, type == ButtonTypes.hands && styles.activeButton]}
                titleStyle={styles.buttonText}
                disabledStyle={styles.disabledButton}
                disabledTitleStyle={styles.disabledButtonText}
                onPress={(value) => switchType(ButtonTypes.hands)}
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
