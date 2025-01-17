import React, { memo, useState } from 'react'
import { Modal, TouchableWithoutFeedback, View } from 'react-native'
import { CustomFastText, CustomTouchableOpacity } from '@poker-shots/components'
import { colors } from '@poker-shots/theme'
import { IconHeader } from '../icon-header'
import { styles } from './filter-context-menu.styles'

interface StatsFiltersProps {
  onContextMenuPress: (action: string) => void
  ContextMenuActionsFilters: Array<{ title: string; actionKey: string }>
  selectedTitle: string
  width?: number
}

export const FilterContextMenu = memo((props: StatsFiltersProps) => {
  const { onContextMenuPress, ContextMenuActionsFilters = [], selectedTitle = '', width = 120 } = props

  const [isVisible, setIsVisible] = useState(false)

  const handleOptionPress = (actionKey: string): void => {
    setIsVisible(false)
    onContextMenuPress(actionKey)
  }

  const openMenu = (): void => setIsVisible(true)
  const closeMenu = (): void => setIsVisible(false)
  return (
    <>
      <CustomTouchableOpacity onPress={openMenu} style={[styles.FilterContainer, { width }]}>
        <CustomFastText style={styles.FilterText}>{selectedTitle}</CustomFastText>
        <IconHeader icon="header-back" size={16} color={colors.palette.blue04} style={styles.ArrowStyle} />
      </CustomTouchableOpacity>

      <Modal transparent visible={isVisible} animationType="fade" onRequestClose={closeMenu}>
        <TouchableWithoutFeedback onPress={closeMenu}>
          <View style={styles.ModalOverlay}>
            <View style={styles.MenuContainer}>
              {ContextMenuActionsFilters.map((action, index) => (
                <CustomTouchableOpacity
                  key={index}
                  onPress={() => handleOptionPress(action.actionKey)}
                  style={index === 0 ? styles.TopMenuOption : styles.MenuOption}
                >
                  <CustomFastText style={styles.MenuText}>{action.title}</CustomFastText>
                </CustomTouchableOpacity>
              ))}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </>
  )
})
