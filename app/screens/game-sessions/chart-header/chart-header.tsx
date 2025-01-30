import React from 'react'
import { View } from 'react-native'
import { Text, Switch, Button } from '@rneui/base'
import { styles } from './chart-header.style'
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'
import { colors } from '@poker-shots/theme'
import {Tooltip} from '../../../components/tooltip'
import { CustomTouchableOpacity } from '@poker-shots/components'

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
          <Switch value={isRupee} onValueChange={toggleRupee} color={colors.palette.blue06} style={{height:24}}/>
          {isRupee ? <Icon name="currency-inr" size={18} color={colors.palette.blueC67} style={styles.icon} /> : <Text style={styles.icon}>BB</Text>}
        </View>
      </View>

      {/* Toggle Buttons and EV Chart Option */}
      <View style={styles.bottomSection}>
        {!isTournament && isShowTypeButton
          ? (
            <View style={styles.buttonGroupContainer}>
              <CustomTouchableOpacity label='Sessions' disabled={type == ButtonTypes.sessions} style={[styles.toggleButton, type == ButtonTypes.sessions && styles.activeButton]} onPress={() => switchType(ButtonTypes.sessions)}>
                <Text style={[styles.buttonText, type == ButtonTypes.sessions && styles.activeButtonText]}>Sessions</Text>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity label='Hands' disabled={type == ButtonTypes.hands} style={[styles.toggleButton, type == ButtonTypes.hands && styles.activeButton]} onPress={() => switchType(ButtonTypes.hands)}>
                <Text style={[styles.buttonText, type == ButtonTypes.hands && styles.activeButtonText]}>Hands</Text>
              </CustomTouchableOpacity>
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
