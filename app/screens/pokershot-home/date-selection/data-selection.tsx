import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import { styles } from './data-selection.styles'
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { palette } from 'app/theme/palette'

type DateSelectionProps = {
  isLast?: boolean
  initialSelection?: 'weekly' | 'monthly' | 'custom'
  dateRangeLabel?: string
  onSelectionChange?: (selection: 'weekly' | 'monthly' | 'custom') => void
  containerStyle?: ViewStyle
  dateInfoStyle?: TextStyle
  titleStyle?: TextStyle
  subtitleStyle?: TextStyle
  optionButtonStyle?: ViewStyle
  optionTextStyle?: TextStyle
};

const ToggleConstants = {
  weekly: 'weekly',
  monthly: 'monthly',
  custom: 'custom'
}

export const DateSelection: React.FC<DateSelectionProps> = ({
  isLast = false,
  initialSelection = 'weekly',
  dateRangeLabel = '02 Sep - Today',
  onSelectionChange,
  containerStyle,
  dateInfoStyle,
  titleStyle,
  subtitleStyle,
  optionButtonStyle,
  optionTextStyle
}) => {
  const [selectedOption, setSelectedOption] = useState(initialSelection)

  const toggleWeeklyMonthly = () => {
    const newSelection =
      selectedOption === ToggleConstants.weekly
        ? ToggleConstants.monthly
        : ToggleConstants.weekly
    setSelectedOption(newSelection)
    onSelectionChange?.(newSelection)
  }

  const handleCustomSelection = () => {
    setSelectedOption(ToggleConstants.custom)
    onSelectionChange?.(ToggleConstants.custom)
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
          <TouchableOpacity
            style={[
              styles.optionButton,
              [ToggleConstants.weekly, ToggleConstants.monthly].includes(selectedOption)
                ? styles.activeButton
                : styles.inactiveButton,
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
          </TouchableOpacity>

          {/* Custom Button */}
          <TouchableOpacity
            style={[
              styles.optionButtonOutline,
              selectedOption === ToggleConstants.custom && styles.activeOutlineButton
            ]}
            onPress={handleCustomSelection}
          >
            <Icon
              name="calendar-outline"
              size={16}
              color={selectedOption === ToggleConstants.custom ? palette.blue04 : palette.greyB0B}
            />
            <Text
              style={[
                styles.optionTextOutline,
                selectedOption === ToggleConstants.custom && styles.activeOutlineText
              ]}
            >
              Custom
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  )
}
