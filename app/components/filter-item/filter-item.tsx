import React from 'react'
import { ViewStyle, Text } from 'react-native'
import { styles } from './filter-item.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

type FilterItemProps = {
  name: string
  label: string
  isSelected: boolean
  onPress: (label: string) => void
  rightComponent?: React.ReactElement
  leftComponent?: React.ReactElement
  filterItemStyle?: ViewStyle
}

export const FilterItem: React.FC<FilterItemProps> = (props) => {
  const { name, label, isSelected, onPress, rightComponent, leftComponent, filterItemStyle } = props
  return (
    <CustomTouchableOpacity style={[styles.FilterItem, isSelected && styles.ActiveFilter, filterItemStyle]} onPress={() => onPress(name)}>
      {!!leftComponent && leftComponent}
      <Text ellipsizeMode="tail" style={[styles.FilterText, isSelected && styles.ActiveFilterText]}>
        {label}
      </Text>
      {!!rightComponent && rightComponent}
    </CustomTouchableOpacity>
  )
}
