import React from 'react'
import { View } from 'react-native'
import { Text } from '@rneui/base'
import { styles } from './chart-header.style'
import { MaterialCommunityIcons as MaterialIcon } from '@expo/vector-icons'
import { colors } from '@poker-shots/theme'
import { CheckBox } from '@rneui/base'
import { Icon } from '@baazi-games/rn-icomoon'
import { Tooltip } from '../../../components/tooltip'
import { CustomTouchableOpacity, Switch } from '@poker-shots/components'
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
  peakProfitLoss: string
  isBB: boolean
  type: keyof typeof ButtonTypes
  switchType: (value: keyof typeof ButtonTypes) => void
  dateRange: string
  shouldShowHandsLabel?: boolean
  isExpanded?: boolean
  isEvChart?: boolean
  setIsEvChart?: (value: boolean) => void
  isEvChartData?: boolean
  endDate?: any
  tooltipMessage?: any
  isSessionDetails?: boolean
  tooltipLabelKey?: string
  toolTipContainerStyle?: any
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
    isEvChartData,
    shouldShowHandsLabel,
    isExpanded,
    isEvChart,
    setIsEvChart,
    endDate,
    tooltipMessage,
    isSessionDetails,
    tooltipLabelKey,
    toolTipContainerStyle
  } = props || {}
  const onChangeEvChart = () => {
    setIsEvChart?.(!isEvChart)
  }

  const disableEvToggle = shouldShowEVToggle(endDate)

  return (
    <View
      style={[
        isExpanded ? styles.containerExpanded : styles.container,
        !isEvChartData && styles.extendedConatiner,
        isExpanded && styles.fullScreenContainer
      ]}
    >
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
              tooltipLabelKey={tooltipLabelKey}
              overlayColor={colors.palette.transparent}
              popover={<Text style={styles.InfoText}>{tooltipMessage}</Text>}
              direction={'down'}
              isExpanded={isExpanded}
            >
              <MaterialIcon name="information-outline" size={16} color={colors.palette.grey909} />
            </Tooltip>
          </View>
          <Text style={styles.subtitle}>{dateRange}</Text>
        </View>
        {!isTournament && !isEvChartData && !isExpanded && (
          <View style={[styles.switchContainer, isExpanded && styles.fullScreenSwitchContainer]}>
            <Switch
              value={isBB}
              activeTrackColor={colors.palette.blue235}
              inActiveTrackColor={colors.palette.blue235}
              onValueChange={toggleBB}
              style={styles.ToggleStyle}
              toggleTextValue={isBB ? 'BB' : '₹'}
              toggleTextStyle={isBB ? styles.ToggleTextONStyle : styles.ToggleTextOFFStyle}
            />
          </View>
        )}
        {!isTournament && !isEvChartData && isExpanded && (
          <View style={styles.rightContainer}>
            <View style={styles.switchContainer}>
              <Switch
                value={isBB}
                activeTrackColor={colors.palette.blue235}
                inActiveTrackColor={colors.palette.blue235}
                onValueChange={toggleBB}
                style={styles.ToggleStyle}
                toggleTextValue={isBB ? 'BB' : '₹'}
                toggleTextStyle={isBB ? styles.ToggleTextONStyle : styles.ToggleTextOFFStyle}
              />
            </View>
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
        )}
      </View>

      {/* Toggle Buttons and EV Chart Option */}
      {!isExpanded && (
        <View
          style={[
            styles.bottomSection,
            !(!isTournament && isShowTypeButton) && styles.extendedBottomSection,
            isExpanded && styles.expandedBottomConatiner
          ]}
        >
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
          ) : null}
        </View>
      )}
    </View>
  )
}
