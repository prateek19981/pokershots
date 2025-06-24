import React from 'react'
import { View } from 'react-native'
import { Text } from '@rneui/base'
import { styles } from './chart-header.style'
import { MaterialCommunityIcons as MaterialIcon } from '@expo/vector-icons'
import { colors } from '@poker-shots/theme'
import { Tooltip } from '../../../components/tooltip'
import { CustomTouchableOpacity, Switch } from '@poker-shots/components'
import classes from '../game-sessions.module.css'
import { Icon } from '@baazi-games/rn-icomoon'
import { CheckBox } from '@rneui/base'
import { shouldShowEVToggle } from './chart-header.helpers'
import { getScreenHeaderLabel } from '../profit-loss-chart.helpers'
export const ButtonTypes = {
  sessions: 'sessions',
  hands: 'hands'
} as const
interface IProfitLossHeader {
  isTournament: boolean
  isShowTypeButton: boolean
  toggleBB: () => void
  isBB: boolean
  peakProfitLoss: string
  type: keyof typeof ButtonTypes
  switchType: (value: keyof typeof ButtonTypes) => void
  dateRange: string
  shouldShowHandsLabel?: boolean
  isExpanded?: boolean
  customStyles?: object
  isEvChart?: boolean
  isSessionDetails?: boolean
  setIsEvChart?: (value: boolean) => void
  isEvChartData?: boolean
  endDate?: any
  tooltipMessage?: any
}
export const ProfitLossHeader = (props: IProfitLossHeader) => {
  const {
    isTournament,
    toggleBB,
    isBB,
    peakProfitLoss = '-',
    type,
    switchType,
    isShowTypeButton,
    dateRange,
    shouldShowHandsLabel,
    isEvChartData,
    isExpanded,
    customStyles,
    isEvChart,
    setIsEvChart,
    endDate,
    isSessionDetails = false,
    tooltipMessage,
    toolTipContainerStyle
  } = props || {}
  const onChangeEvChart = () => {
    setIsEvChart?.(!isEvChart)
  }

  const disableEvToggle = shouldShowEVToggle(endDate)

  return (
    <View style={[styles.container, isExpanded && styles.fullScreenContainer, customStyles]}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <View style={styles.row}>
            <Text style={styles.title}>{getScreenHeaderLabel({ isEvChartData, isTournament, shouldShowHandsLabel })}</Text>
            <Tooltip
              skipAndroidStatusBar={true}
              pointerColor={colors.palette.white}
              containerStyle={[styles.InfoView, toolTipContainerStyle]}
              backgroundColor={colors.palette.white}
              closeOnlyOnBackdropPress={true}
              withPointer
              overlayColor={colors.palette.transparent}
              popover={<Text style={styles.InfoText}>{tooltipMessage}</Text>}
              direction={'down'}
            >
              <MaterialIcon name="information-outline" size={16} color={colors.palette.grey909} />
            </Tooltip>
          </View>
          <Text style={styles.subtitle}>{dateRange}</Text>
        </View>
        {!isTournament && !isEvChartData && (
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
      <View style={[styles.bottomSection, !(!isTournament && isShowTypeButton) && styles.extendedBottomSection]}>
        {!isTournament && isShowTypeButton ? (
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
        ) : null}
        {isSessionDetails && (
          <View style={styles.peakProfit}>
            <Text style={styles.peakProfitLabel}>Peak Profit:</Text>
            <Text style={styles.peakProfitValue}>{peakProfitLoss}</Text>
          </View>
        )}
        {!isTournament && !isEvChartData ? (
          <View id="wrapper" style={styles.flex}>
            <View style={styles.evChartToggleContainer}>
              <Text style={[styles.evChartText, disableEvToggle && styles.disabledEvChart]}>EV Chart</Text>
              <CheckBox
                checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.blue06} />}
                uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={colors.palette.gre7A7} />}
                checked={isEvChart || false}
                onPress={onChangeEvChart}
                containerStyle={styles.evChartCheckbox}
                disabled={disableEvToggle}
                disabledStyle={styles.disabledEvChart}
                wrapperStyle={styles.wrapperStyle}
              />
            </View>
          </View>
        ) : null}
      </View>
    </View>
  )
}
