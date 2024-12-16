import React from 'react'
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons'
import { styles } from './data-selection.styles'
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle, Button } from 'react-native'
import { palette } from '@poker-shots/theme'
import EntypoIcon from 'react-native-vector-icons/Entypo'
import { ToggleConstants } from '../cash-section/use-poker-shot-summary-filter'

type DateSelectionProps = {
  isLast?: boolean
  initialSelection?: keyof typeof ToggleConstants
  dateRangeLabel?: string | null
  setSelectedOption?: (selection: keyof typeof ToggleConstants) => void
  selectedOption?: keyof typeof ToggleConstants,
  containerStyle?: ViewStyle
  dateInfoStyle?: TextStyle
  titleStyle?: TextStyle
  subtitleStyle?: TextStyle
  optionButtonStyle?: ViewStyle
  optionTextStyle?: TextStyle,
  openDateSelector?: () => void
};

export const DateSelection: React.FC<DateSelectionProps> = ({
  isLast = false,
  selectedOption,
  setSelectedOption,
  dateRangeLabel = '02 Sep - Today',
  containerStyle,
  dateInfoStyle,
  titleStyle,
  subtitleStyle,
  optionButtonStyle,
  optionTextStyle,
  openDateSelector,
}) => {

  const toggleWeeklyMonthly = () => {
    const newSelection =
      selectedOption === ToggleConstants.weekly
        ? ToggleConstants.monthly
        : ToggleConstants.weekly
    setSelectedOption?.(newSelection)
  }

  const Toggle = <View style={styles.toggle} />

  const singularLabel = selectedOption === ToggleConstants.weekly ? 'Week' : 'Month'
  const pluralLabel = selectedOption === ToggleConstants.weekly ? 'Weekly' : 'Monthly'

  return (
    <View style={[styles.container, containerStyle]}>
      {/* Left Section */}
      <View style={[styles.dateInfo, dateInfoStyle]}>
        <Text style={[styles.title, titleStyle]}>{isLast ? 'Last' : 'Current'} {singularLabel}</Text>
        <Text style={[styles.subtitle, subtitleStyle]}>{dateRangeLabel}</Text>
      </View>

      {/* Right Section */}
      {!isLast && (
        <View style={styles.options}>
          {/* Weekly/Monthly Toggle Button */}
          {selectedOption !== ToggleConstants.custom && <TouchableOpacity
            style={[
              styles.optionButton,
              styles.activeButton,
              optionButtonStyle
            ]}
            onPress={toggleWeeklyMonthly}
          >
            {selectedOption === ToggleConstants.weekly && Toggle}
            <Text
              style={[
                styles.optionText,
                selectedOption === ToggleConstants.weekly || selectedOption === ToggleConstants.monthly
                  ? styles.activeText
                  : styles.inactiveText,
                optionTextStyle
              ]}
            >
              {pluralLabel}
            </Text>
            {selectedOption === ToggleConstants.monthly && Toggle}
          </TouchableOpacity>}

          {/* Custom Button */}
          <TouchableOpacity
            style={[
              styles.optionButtonOutline,
              selectedOption === ToggleConstants.custom && styles.activeOutlineButton
            ]}
            onPress={openDateSelector}
          >
            <Icon
              name="calendar-outline"
              size={20}
              color={selectedOption === ToggleConstants.custom ? palette.blue04 : palette.greyB0B}
            />
            <Text
              style={[
                styles.optionTextOutline,
                selectedOption === ToggleConstants.custom && styles.activeOutlineText
              ]}
            >
              {selectedOption == ToggleConstants.custom ? dateRangeLabel : 'Custom'}
            </Text>
            {selectedOption == ToggleConstants.custom && dateRangeLabel && <EntypoIcon name="circle-with-cross" size={16} color={palette.blue04} />}
          </TouchableOpacity>
        </View>
      )}


    </View>
  )
}
