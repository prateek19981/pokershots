import React from 'react'
import { View } from 'react-native'
import { Text } from '@rneui/base'
import { styles } from './chart-header.style'
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'
import { colors } from '@poker-shots/theme'
import { Tooltip } from '../../../components/tooltip'
import { CustomTouchableOpacity, Switch } from '@poker-shots/components'
import classes from '../game-sessions.module.css'
export const ButtonTypes = {
  sessions: 'sessions',
  hands: 'hands'
} as const
interface IProfitLossHeader {
  isTournament: boolean
  isShowTypeButton: boolean
  toggleBB: () => void
  isBB: boolean
  type: keyof typeof ButtonTypes
  switchType: (value: keyof typeof ButtonTypes) => void
  dateRange: string
  shouldShowHandsLabel?: boolean
  isExpanded?: boolean
  customStyles?: object
}
export const ProfitLossHeader = (props: IProfitLossHeader) => {
  const { isTournament, toggleBB, isBB, type, switchType, isShowTypeButton, dateRange, shouldShowHandsLabel, isExpanded, customStyles} = props || {}
  return (
    <View style={[styles.container, isExpanded && styles.fullScreenContainer, customStyles]}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <View style={styles.row}>
            <Text style={styles.title}>{shouldShowHandsLabel ? 'Profit/Loss (Hands wise)' : 'Profit/Loss'}</Text>
            <Tooltip
              skipAndroidStatusBar={true}
              pointerColor={colors.palette.white}
              containerStyle={styles.InfoView}
              backgroundColor={colors.palette.white}
              closeOnlyOnBackdropPress={true}
              withPointer
              overlayColor={colors.palette.transparent}
              popover={<Text style={styles.InfoText}>Play at least 5 games to get your skill score</Text>}
              direction={'down'}
            >
              <Icon name="information-outline" size={16} color={colors.palette.grey909} />
            </Tooltip>
          </View>
          <Text style={styles.subtitle}>{dateRange}</Text>
        </View>
        {!isTournament && (
          <View style={[styles.switchContainer, isExpanded && styles.fullScreenSwitchContainer]}>
            <Switch
              value={isBB}
              activeTrackColor={colors.palette.blue235}
              inActiveTrackColor={colors.palette.blue235}
              onValueChange={toggleBB}
              style={styles.ToggleStyle}
              toggleTextValue={isBB ? 'BB' : '₹'}
              toggleTextStyle={{ $$css: true, _: isBB ? classes.ToggleTextONStyle : classes.ToggleTextOFFStyle }}
            />
          </View>
        )}
      </View>
      {/* Toggle Buttons and EV Chart Option */}
      <View style={styles.bottomSection}>
        {!isTournament && isShowTypeButton
          ? (
            <View style={styles.buttonGroupContainer}>
              <CustomTouchableOpacity
                label="Sessions"
                disabled={type == ButtonTypes.sessions}
                style={[styles.toggleButton, type == ButtonTypes.sessions && styles.activeButton]}
                onPress={() => switchType(ButtonTypes.sessions)}
              >
                <Text style={[styles.buttonText, type == ButtonTypes.sessions && styles.activeButtonText]}>Sessions</Text>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity
                label="Hands"
                disabled={type == ButtonTypes.hands}
                style={[styles.toggleButton, type == ButtonTypes.hands && styles.activeButton]}
                onPress={() => switchType(ButtonTypes.hands)}
              >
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