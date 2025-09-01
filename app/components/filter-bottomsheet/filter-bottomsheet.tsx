import BottomSheet, { BottomSheetView, BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { useState, useMemo, useEffect } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { Portal } from '@gorhom/portal'
import { styles } from './filter-bottom-sheet.styles'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { CheckBox, Icon } from '@rneui/base'
import { palette } from '@poker-shots/theme'

export const FilterBottomSheet = ({
  groups,
  resetFilters,
  onApply,
  layout = 'panel',
  setActiveSheet,
  activeSheet
}) => {
  const [activeGroup, setActiveGroup] = useState(groups[0]?.key)

  useEffect(() => {
    if (activeSheet){
      setActiveGroup(groups[0]?.key)
    }
  }, [activeSheet])

  const snapPoints = useMemo(() => (layout === 'simple' ? ['40%'] : ['70%']), [layout])

  const handleFilterPress = (key: string) => {
    setActiveGroup(key)
  }

  const renderOption = (group, option) => {
    console.log('option', option)
    console.log('group', group)
    return <CheckBox
      title={option.label}
      textStyle={styles.optionText}
      checkedIcon={<Icon name={'radio-button-checked'} size={20} color={palette.blue04} />}
      uncheckedIcon={<Icon name={'radio-button-unchecked'} size={20} color={ palette.gre7A7 } />}
      checkedColor={palette.blue04}
      uncheckedColor={ palette.gre7A7}
      checked={false}
      onPress={() => {
        alert('pressed')
      }}
    />
  }

  const currentGroup = groups.find((g) => g.key === activeGroup)
  return (
    <Portal>
      {activeSheet && (
        <BottomSheet
          enablePanDownToClose
          index={0}
          snapPoints={snapPoints}
          onClose={() => setActiveSheet(null)} // reset when closed
        >
          {layout === 'panel'
            ? (
              <BottomSheetView style={styles.container}>
                <View style={styles.dataContainer}>
                  <View style={styles.left}>
                    {groups?.length > 0 &&
                    groups.map(
                      (group) =>
                        group.key !== 'duration' && (
                          <CustomTouchableOpacity
                            key={group.key}
                            onPress={() => handleFilterPress(group.key)}
                          >
                            <Text style={styles.label}>{group.title}</Text>
                          </CustomTouchableOpacity>
                        )
                    )}
                  </View>

                  <View style={styles.right}>
                    <BottomSheetFlatList
                      data={currentGroup?.options}
                      keyExtractor={(item) => item?.id}
                      renderItem={({ item }) => (
                        <View style={styles.group}>
                          {item.title && <Text style={styles.groupTitle}>{item.title}</Text>}
                          {renderOption(currentGroup, item)}
                        </View>
                      )}
                    />
                  </View>
                </View>
                <View style={styles.footer}>
                  <TouchableOpacity
                    style={[styles.button, styles.resetBtn]}
                    onPress={resetFilters}
                  >
                    <Text style={styles.resetText}>Reset</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.button, styles.applyBtn]}
                    onPress={() => onApply?.({})}
                  >
                    <Text style={styles.applyText}>Apply</Text>
                  </TouchableOpacity>
                </View>
              </BottomSheetView>
            )
            : (
              <BottomSheetView style={styles.container}>
                <View style={styles.dataContainer}>
                  <View style={styles.right}>
                    <BottomSheetFlatList
                      data={currentGroup?.options}
                      keyExtractor={(item: any) => item.id}
                      renderItem={({ item }: { item: any }) => (
                        <View style={styles.group}>
                          {item.title && <Text style={styles.groupTitle}>{item.title}</Text>}
                          {renderOption(currentGroup, item)}
                        </View>
                      )}
                    />
                  </View>
                </View>
              </BottomSheetView>
            )}
        </BottomSheet>
      )}
    </Portal>
  )
}
