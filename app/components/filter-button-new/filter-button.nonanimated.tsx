import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View, ImageStyle, Text, ViewStyle } from 'react-native'

import { delay } from '../../utils'
import { CustomImage } from '../custom-image'
import { Icon } from '@baazi-games/rn-icomoon'
// import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import { styles } from './filter-buttons-new.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

interface IFilterButtonProps {
  onPress: any
  title: any
  totalFilterCount?: number
  iconPosition: 'left' | 'right'
  icon?: any
  iconStyle?: ImageStyle
  filterKey?: string
  isForceDark?: boolean
  isInitialSelected?: boolean
  rightIconName?: string
  label?: string
  customTitleStyle?: ViewStyle
  customButtonContainer?: object
}

export interface IFilterButtonRef {
  toggleFilter: (value: number) => Promise<any>
}

const FilterButtonComponent = forwardRef((props: IFilterButtonProps, ref: Ref<IFilterButtonRef>) => {
  const { onPress, title, iconPosition, totalFilterCount, filterKey = '', icon, iconStyle, label = '', customTitleStyle, customButtonContainer = {} } = props
  console.log({customButtonContainer})

  const [isSelected, setIsSelected] = useState(false)
  const animatedValueRef = useRef(0)

  const toggleFilter = useCallback(
    async (value: number) => {
      animatedValueRef.current = value
      const newValue = value === 1
      if (isSelected !== newValue) {
        setIsSelected(newValue)
      }
      await delay(100)
    },
    [isSelected]
  )

  useImperativeHandle(ref, () => ({ toggleFilter }))

  useEffect(() => {
    if (!totalFilterCount !== !animatedValueRef.current) {
      toggleFilter(totalFilterCount ? 1 : 0)
    }
  }, [totalFilterCount])

  if (iconPosition === 'left') {
    return (
      <CustomTouchableOpacity
        key={filterKey}
        onPress={() => !!onPress && onPress(filterKey, animatedValueRef.current)}
        style={{...styles.ButtonContainer, customButtonContainer}}
      >
        <View style={styles.ButtonLeft}>
          {isSelected ? (
            <View style={[styles.FiltersOverlayCountContainer, styles.NumberOfFiltersContainer]}>
              <Text style={styles.NumberOfFiltersText}>{totalFilterCount}</Text>
            </View>
          ) : (
            <View style={[styles.FiltersOverlayCountContainer, styles.FilterOverlayIconContainer]}>
              {/* <LobbyFilterIcon height={14} width={14} style={styles.FilterOverlayIcon} fill={colors.filterIconColor} /> */}
            </View>
          )}
          <Text style={[styles.TableButtonTitleMain, isSelected ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected]}>
            {title}
          </Text>
          <Icon name={'loss'} size={14} style={styles.DownArrowIcon} />
        </View>
        <View style={styles.Triangle} />
      </CustomTouchableOpacity>
    )
  }

  return (
    <CustomTouchableOpacity
      testID={filterKey}
      key={filterKey}
      style={[styles.ButtonBorder, styles.ButtonBorderNormal, isSelected ? styles.ButtonBorderSelected : styles.ButtonBorderNotSelected, customButtonContainer]}
      onPress={() => !!onPress && onPress(filterKey, animatedValueRef.current, label)}
    >
      {icon ? <CustomImage source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
      <Text
        style={[
          styles.TableButtonTitle,
          isSelected ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected,
          customTitleStyle
        ]}
      >
        {title}
      </Text>
      {/* {isSelected ? (
        <View style={styles.IconContainer}>
          <Icon name={'header-cross'} style={styles.TableRoundButton} color={colors.filterCrossColor} size={16} />
        </View>
      ) : null} */}
    </CustomTouchableOpacity>
  )
})

export const FilterButton = memo(FilterButtonComponent)
