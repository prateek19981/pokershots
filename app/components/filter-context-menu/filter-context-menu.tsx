import React, { memo } from 'react'
import { CustomFastText } from '../custom-fast-text'
import { styles } from './filter-context-menu.styles'
import { View } from 'react-native'
import { colors } from '@poker-shots/theme'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { IconHeader } from '../icon-header'

interface StatsFiltersProps {
  onContextMenuPress: FunctionType
  ContextMenuActionsFilters: Array<ContextMenuAction>
  selectedTitle: string
  width?: number
}

export const FilterContextMenu = memo((props: StatsFiltersProps) => {

  const { onContextMenuPress, ContextMenuActionsFilters = [], selectedTitle = '', width = 120 } = props

  return (
    <ContextMenu actions={ContextMenuActionsFilters} dropdownMenuMode={true} previewBackgroundColor={colors.palette.transparent} onPress={onContextMenuPress}>
      <View style={[styles.FilterContainer, { width }]}>
        <CustomFastText style={styles.FilterText}>{selectedTitle}</CustomFastText>
        <IconHeader icon='header-back' size={16} color={colors.palette.blue04} style={styles.ArrowStyle} />
      </View>
    </ContextMenu>
  )
})
