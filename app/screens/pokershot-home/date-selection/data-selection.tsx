import React from 'react'
import { styles } from './data-selection.styles'
import { View, Text, ViewStyle, TextStyle } from 'react-native'
import { palette } from '@poker-shots/theme'
import EntypoIcon from '@expo/vector-icons/Entypo'
import { ToggleConstants } from '../cash-section/use-poker-shot-summary-filter'
import { CustomTouchableOpacity } from '@poker-shots/components'
import { SVGS } from '../../../assets/svgs'
import { createGAEvent, GA_EVENT_NAMES, GA_FILTER_NAME, GA_SCREEN_NAMES } from '../../../utils/ga-events'

type DateSelectionProps = {
  isLast?: boolean
  initialSelection?: keyof typeof ToggleConstants
  dateRangeLabel?: string | null
  setSelectedOption?: (selection: keyof typeof ToggleConstants) => void
  selectedOption?: keyof typeof ToggleConstants
  containerStyle?: ViewStyle
  dateInfoStyle?: TextStyle
  titleStyle?: TextStyle
  subtitleStyle?: TextStyle
  optionButtonStyle?: ViewStyle
  optionTextStyle?: TextStyle
  openDateSelector?: () => void
  toggleLastDateSelector?: () => void
}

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
  toggleLastDateSelector
}) => {
  const toggleWeeklyMonthly = () => {
    const newSelection = selectedOption === ToggleConstants.weekly ? ToggleConstants.monthly : ToggleConstants.weekly
    setSelectedOption?.(newSelection)
    createGAEvent(GA_EVENT_NAMES.WEEK_MONTH_TOGGLE_CLICKED, {
      filterName: GA_FILTER_NAME.WEEK_MONTH_TOGGLE,
      filterValue: newSelection,
      screenName: GA_SCREEN_NAMES.OVERVIEW
    })
  }

  const onPressDateSelection = () => {
    if (openDateSelector) {
      openDateSelector()
      if (toggleLastDateSelector) {
        toggleLastDateSelector()
      }
      createGAEvent(GA_EVENT_NAMES.CUSTOM_DATE_CLICKED, {
        screenName: GA_SCREEN_NAMES.OVERVIEW
      })
    }
  }

  const Toggle = <View style={styles.toggle} />

  const singularLabel = selectedOption === ToggleConstants.weekly ? 'Week' : 'Month'
  const pluralLabel = selectedOption === ToggleConstants.weekly ? 'Weekly' : 'Monthly'

  return (
    <View style={[styles.container, containerStyle]}>
      {/* Left Section */}
      <View style={[styles.dateInfo, dateInfoStyle]}>
        <Text style={[styles.title, titleStyle]}>
          {selectedOption === ToggleConstants.custom ? 'Custom Range' : isLast ? `Last ${singularLabel}` : `Current ${singularLabel}`}
        </Text>
        <Text style={[styles.subtitle, subtitleStyle]}>{dateRangeLabel}</Text>
      </View>

      {/* Right Section */}
      {!isLast && (
        <View style={styles.options}>
          {/* Weekly/Monthly Toggle Button */}
          {selectedOption !== ToggleConstants.custom && (
            <CustomTouchableOpacity style={[styles.optionButton, styles.activeButton, optionButtonStyle]} onPress={toggleWeeklyMonthly}>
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
            </CustomTouchableOpacity>
          )}

          {/* Custom Button */}
          <CustomTouchableOpacity
            style={[styles.optionButtonOutline, selectedOption === ToggleConstants.custom && styles.activeOutlineButton]}
            onPress={onPressDateSelection}
          >
            <SVGS.CalenderIcon />
            <Text style={[styles.optionTextOutline, selectedOption === ToggleConstants.custom && styles.activeOutlineText]}>
              {selectedOption == ToggleConstants.custom ? dateRangeLabel : 'Custom'}
            </Text>
            {selectedOption == ToggleConstants.custom && dateRangeLabel && (
              <EntypoIcon name="circle-with-cross" size={16} color={palette.blue04} />
            )}
          </CustomTouchableOpacity>
        </View>
      )}
    </View>
  )
}
