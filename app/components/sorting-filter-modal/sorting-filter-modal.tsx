import React, { Fragment, JSX, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, StyleSheet, View, Text } from 'react-native'
import cloneDeep from 'lodash/cloneDeep'
import { CustomTouchableOpacity, IconHeader } from '@poker-shots/components'
import { colors } from '@poker-shots/theme'
import { filterOptions, gameTypeFilterValues, sortByValues, buyInFilterValues } from './sorting-filter-modal.presets'
import { makeStyles, MENU_ITEM_HEIGHT } from './sorting-filter-modal.styles'
import { IFilterStoreType, SortingFilterType } from '../../store/filter-sorting-store'
import { ModalType, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { Icon } from '@baazi-games/rn-icomoon'
import { CheckBox } from '@rneui/base'
import { Device } from '@poker-shots/utils'

type HomeTourneyFilterModalProps = {
  isVisible: boolean
  onModalClose: () => void
  filterDetails: IFilterStoreType
}

export const SortingFilterModal = (props: HomeTourneyFilterModalProps) => {
  const { isVisible, onModalClose, filterDetails } = props
  const styles = makeStyles(colors, false)

  const animCurrentSection = useRef(new Animated.Value(0)).current
  const [form, setForm] = useState<SortingFilterType>(cloneDeep(filterDetails))
  const [currentSection, setCurrentSection] = useState(0)
  const [hasChanged, setHasChanged] = useState(false)
  const isDark = false

  const onSubmit = (): void => {
    onModalClose?.()
    filterDetails.applyFilter(form)
  }

  const checkIfChanged = useCallback(() => {
    setHasChanged(JSON.stringify(form) !== JSON.stringify(filterDetails))
  }, [form, filterDetails])

  useEffect(() => {
    checkIfChanged()
  }, [form, checkIfChanged])

  const onClear = useRef(() => {
    filterDetails.resetFilter()
    setForm(cloneDeep(filterDetails))
  }).current

  const getNumSelectedFilters = (options: { key: string }[] = []): number => {
    if (options.length) {
      return options.map(({ key }) => form[key]).reduce((prev, c) => (prev as number) + (c ? 1 : 0), 0)
    }
    return 0
  }

  useEffect(() => {
    if (isVisible) {
      setForm(cloneDeep(filterDetails))
    }
  }, [isVisible])

  const updateValue = useCallback((filterName: string, value: boolean | string, key: string) => {
    setForm((prevForm) => {
      let newForm: SortingFilterType
      switch (filterName) {
        case 'sortBy':
          newForm = { ...prevForm, [key]: value }
          break

        default:
          newForm = { ...prevForm, [key]: value }
          break
      }
      return newForm
    })
  }, [])

  const renderDivider = (filterLength: number, index: number) => filterLength !== index ? <View style={styles.SelectionBorder} /> : null

  const renderFirstFilterSection = (): JSX.Element => (
    <View style={styles.CheckboxFilterContainer}>
      {sortByValues.map((el, index) => (
        <Fragment key={index}>
          <View style={styles.SelectionContainer}>
            <CheckBox
              title={el.label}
              textStyle={styles.SelectionTitle}
              checkedIcon={<Icon name={'radio-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              uncheckedIcon={<Icon name={'radio-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
              checkedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
              uncheckedColor={isDark ? colors.palette.whiteEA : colors.palette.blue04}
              checked={el.value === form.sortBy}
              containerStyle={styles.CheckBoxContainerStyle}
              onPress={() => updateValue('sortBy', el.value, 'sortBy')}
            />
          </View>
          {renderDivider(sortByValues.length, index + 1)}
        </Fragment>
      ))}
    </View>
  )

  const renderThirdFilterSection = (): JSX.Element => (
    <View style={styles.CheckboxFilterContainer}>
      {gameTypeFilterValues.map(({ title, key }, index) => {
        const isSelected = form[key]

        return (
          <Fragment key={index}>
            <CustomTouchableOpacity
              activeOpacity={1}
              style={styles.SelectionContainer}
              onPress={() => updateValue('gameType', !isSelected, key)}
            >
              <CheckBox
                checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                uncheckedIcon={
                  <Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />
                }
                checked={isSelected}
                onPress={() => updateValue('gameType', !isSelected, key)}
                containerStyle={styles.CheckBoxContainerStyle}
                title={title}
                textStyle={styles.SelectionTitle}
              />
            </CustomTouchableOpacity>
            {renderDivider(gameTypeFilterValues.length, index + 1)}
          </Fragment>
        )
      })}
    </View>
  )

  const renderFifthFilterSection = (): JSX.Element => (
    <View style={styles.CheckboxFilterContainer}>
      {buyInFilterValues.map(({ title, key }, index) => {
        const isSelected = form[key]
        return (
          <Fragment key={index}>
            <CustomTouchableOpacity
              activeOpacity={1}
              style={styles.SelectionContainer}
              onPress={() => updateValue('stake', !isSelected, key)}
            >
              <CheckBox
                checkedIcon={<Icon name={'checkbox-checked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />}
                uncheckedIcon={
                  <Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />
                }
                checked={isSelected}
                onPress={() => updateValue('stake', !isSelected, key)}
                containerStyle={styles.CheckBoxContainerStyle}
                title={title}
                textStyle={styles.SelectionTitle}
              />
            </CustomTouchableOpacity>
            {renderDivider(buyInFilterValues.length, index + 1)}
          </Fragment>
        )
      })}
    </View>
  )

  const sections = [
    {
      render: renderFirstFilterSection,
      modelKey: 'sortBy',
      options: []
    },
    {
      render: renderThirdFilterSection,
      modelKey: 'gameType',
      options: gameTypeFilterValues
    },
    {
      render: renderFifthFilterSection,
      modelKey: 'stake',
      options: buyInFilterValues
    }
  ]

  const renderFilter = (): JSX.Element => {
    if (sections[currentSection]) {
      return sections[currentSection].render()
    }

    return <View />
  }
  return (
    <SwipeModal
      tag={'TourneyFilterModal'}
      isVisible={isVisible}
      onBackdropPress={onModalClose}
      onModalHide={onModalClose}
      modalType={Device.isWeb ? ModalType.NON_ANIMATED : ModalType.REANIMATED}
      showHeader={false}
      containerStyle={styles.Container}
    >
      <View style={styles.ModalContainer}>
        <View style={styles.HeaderContainer}>
          <Text style={styles.HeaderText}>Filters/Sorting</Text>
        </View>
        <View style={styles.FilterCategory}>
          <Animated.View style={styles.FilterOptions}>
            <Animated.View
              style={[
                styles.FilterCategoryIndicator,
                {
                  transform: [
                    {
                      translateY: animCurrentSection.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, MENU_ITEM_HEIGHT]
                      })
                    }
                  ]
                }
              ]}
            />
            {filterOptions.map((title, index) => {
              const isCurrentSection = currentSection === index

              return (
                <CustomTouchableOpacity
                  key={index}
                  onPress={() => {
                    setCurrentSection(index)

                    Animated.timing(animCurrentSection, {
                      toValue: index,
                      duration: 200,
                      easing: Easing.inOut(Easing.circle),
                      useNativeDriver: true
                    }).start()
                  }}
                  activeOpacity={1}
                  style={styles.Filter}
                >
                  <Text
                    style={[
                      styles.FilterTitle,
                      {
                        color: isCurrentSection ? colors.inverseBlackWhiteColor : isDark ? colors.palette.greyA2 : colors.palette.grey70
                      }
                    ]}
                  >
                    {title}
                  </Text>
                </CustomTouchableOpacity>
              )
            })}
          </Animated.View>
          <View style={styles.FilterOptionsTab}>{renderFilter()}</View>
        </View>
        <View style={styles.ModalButtonContainer}>
          <View style={styles.ResetButton}>
            <CustomTouchableOpacity style={styles.ResetChangesButtonContainer} onPress={onClear}>
              <Text style={styles.ResetFilter}>Reset</Text>
            </CustomTouchableOpacity>
          </View>
          <View style={styles.ApplyButton}>
            <CustomTouchableOpacity style={!hasChanged ? styles.DisabledButton : styles.ApplyChangesButtonContainer} onPress={onSubmit} disabled={!hasChanged}>
              <Text style={[styles.ApplyFilter, !hasChanged && styles.DisabledText]}>Apply</Text>
            </CustomTouchableOpacity>
          </View>
        </View>
      </View>
    </SwipeModal>
  )
}
