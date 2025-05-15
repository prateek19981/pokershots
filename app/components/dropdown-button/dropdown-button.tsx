import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ImageStyle, Text, View } from 'react-native'
import { cloneDeep } from 'lodash'
import { styles } from './dropdown-button.styles'
import { Tooltip } from '../tooltip'
import { CustomImage } from '../custom-image'
import Icon from '@expo/vector-icons/EvilIcons'
import { colors } from '../../theme'
import { uuid } from 'expo-modules-core'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { SVGS } from '@poker-shots/assets'
import { getIsWeb } from '@poker-shots/utils'

interface DropdownData {
  key: string
  title: string
  label: string
}
interface AnimatedDropdownButtonProps {
  displayTitle?: string
  dropDownData: DropdownData[]
  index: number
  icon?: string
  iconStyle?: ImageStyle
  isSng?: boolean
  filterDetails: any
  isGraphQL?: boolean
  applyFilter?: (filter: { [key: string]: any }) => void
  selectedType?: any
  CustomHeight?: any
  CustomMargin?: any
}

const customProps = {
  dropDownHeight: getIsWeb() ? 100 : 150,
  dropDownWidth: 160
}

export const DropdownButton = (props: AnimatedDropdownButtonProps) => {
  const tooltipRef = useRef(null)
  const {
    index = uuid.v4(),
    displayTitle = 'Dropdown',
    dropDownData = [],
    icon = '',
    iconStyle,
    filterDetails = {},
    applyFilter = null,
    selectedType,
    CustomHeight,
    customDropDownStyles = {},
    CustomButtonStyle = {}
  } = props
  const [form, setForm] = useState<any>(cloneDeep(filterDetails))
  const [isSelected, setIsSelected] = useState(false)

  useEffect(() => {
    setForm(cloneDeep(filterDetails))
  }, [filterDetails])

  const onPressApplyFilter = useCallback((updatedValue: boolean, prevValue: boolean, key: string) => {
    if (prevValue !== updatedValue) {
      applyFilter?.({ [key]: updatedValue })
    }
    tooltipRef.current.toggleTooltip()
  }, [])

  const renderPopover = (customDropDownStyles = {}) => (
    <View style={[styles.DropDownContentContainer, customDropDownStyles]}>
      {dropDownData.map(({ key, title, label }, index) => {
        const isSelectedOption = form[key] || selectedType === key
        const isFirstOption = index === 0
        const isLastOption = dropDownData.length - 1 === index

        return (
          <CustomTouchableOpacity
            key={`key-${index}`}
            style={[
              styles.DropDownItem,
              isSelectedOption && styles.selectedContainer,
              isFirstOption && styles.selectedTopContainer,
              isLastOption && styles.selectedBottomContainer
            ]}
            onPress={() => onPressApplyFilter(true, isSelectedOption, key)}
          >
            <Text style={styles.SelectionTitle}>{title}</Text>
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )

  return (
    <Tooltip
      ref={tooltipRef}
      skipAndroidStatusBar={true}
      height={CustomHeight || customProps.dropDownHeight}
      width={customProps.dropDownWidth}
      backgroundColor="#FFF"
      containerStyle={styles.DropDownContainer}
      overlayColor={colors.palette.transparent}
      popover={renderPopover(customDropDownStyles)}
      closeOnlyOnBackdropPress={true}
      onClose={() => setIsSelected(false)}
      onOpen={() => setIsSelected(true)}
      isExpanded={false}
      isDropdownTriangle={true}
    >
      <View
        key={'button-' + index}
        style={[styles.ButtonBorder, styles.ButtonBorderNormal, styles.ButtonBorderSelected, CustomButtonStyle]}
      >
        {icon ? <CustomImage source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
        <Text style={styles.TableButtonTitleSelected}>{displayTitle}</Text>
        <View style={{ transform: [{ rotate: isSelected ? '180deg' : '0deg' }] }}>
          <SVGS.DownArrow />
        </View>
      </View>
    </Tooltip>
  )
}
