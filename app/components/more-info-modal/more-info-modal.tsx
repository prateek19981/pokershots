import React, { forwardRef, useEffect, useRef } from 'react'
import { View, Text } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { styles } from './more-info-modal.styles'
import { colors } from '@poker-shots/theme'
import { useNavigation } from '@react-navigation/native'
import { immer } from 'zustand/middleware/immer'
import { create } from 'zustand'
import { MoreInfoStore } from '@poker-shots/screens'
import BottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet'
import { CustomFlashList } from '../custom-flash-list'
import { MORE_INFO_MODAL_CONFIG } from './more-info-modal.constants'
import { throttle } from 'lodash'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

interface MenuItem {
  title: string
  IconComponent: React.FC
  onPress?: () => void
}

// MenuItem Component
const MenuItem = (props: MenuItem) => {
  const { title, onPress, IconComponent } = props
  return (
    <CustomTouchableOpacity style={styles.MenuItem} onPress={onPress}>
      <View style={styles.IconContainer}>
        <IconComponent />
      </View>
      <Text style={styles.MenuText}>{title}</Text>
    </CustomTouchableOpacity>
  )
}

export const useFilterStore = create<MoreInfoStore>()(
  immer((set) => ({
    showMoreFilterModal: false,
    setShowMoreFilterModal: (status: boolean) =>
      set((state) => {
        state.showMoreFilterModal = status
      })
  }))
)

export const MoreInfoModal = forwardRef(() => {
  const navigation = useNavigation()
  const { showMoreFilterModal, setShowMoreFilterModal } = useFilterStore()
  const bottomSheetRef = useRef<any>()
  const prevOffset = useRef(0) // Keep track of the previous scroll position
  const currentState = useRef('collapsed') // Keep track of the current state of the bottom sheet

  const navigateTo = (screenName: string, params?: {}) => {
    if (screenName) {
      navigation.navigate(screenName, params)
      hideModal()
    }
  }

  const hideModal = (): void => {
    bottomSheetRef.current?.close() // Close the bottom sheet
    setShowMoreFilterModal(false)
  }

  const showModal = (): void => {
    bottomSheetRef.current?.snapToIndex(0)
  }

  const handleSheetChanges = (index) => {
    if (index === -1) setShowMoreFilterModal(false) // Close modal when dismissed
  }

  const renderBackdrop = (props) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      opacity={0.5} // Customize the backdrop opacity (adjust as needed)
      enableTouchThrough={false}
    />
  )

  useEffect(() => {
    if (showMoreFilterModal) {
      showModal()
    } else {
      hideModal()
    }
  }, [showMoreFilterModal])

  const renderItem = ({ item }) => (
    <View key={item.section}>
      <Text style={styles.Header}>{item.section}</Text>
      <View style={styles.Row}>
        {item.items.map((menuItem, index) => (
          <MenuItem
            key={index}
            title={menuItem.title}
            IconComponent={menuItem.IconComponent}
            onPress={() => menuItem.navigationParams && navigateTo(menuItem.navigationParams?.screen, menuItem.navigationParams?.params)}
          />
        ))}
      </View>
    </View>
  )

  const moveSheet = throttle((direction) => {
    if (direction === 'down' && currentState.current === 'expanded') {
      bottomSheetRef.current?.collapse()
      currentState.current = 'collapsed'
    }
    if (direction === 'up' && currentState.current === 'collapsed') {
      bottomSheetRef.current?.expand()
      currentState.current = 'expanded'
    }
  }, 100)

  const handleScroll = (event) => {
    const currentOffset = event.nativeEvent?.contentOffset?.y
    const direction = currentOffset > prevOffset.current ? 'down' : 'up'
    moveSheet(direction)
    prevOffset.current = currentOffset // Update previous offset
  }

  return (
    <BottomSheet
      index={-1}
      ref={bottomSheetRef}
      onChange={handleSheetChanges}
      snapPoints={['70%']}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
    >
      <BottomSheetView>
        <CustomFlashList
          data={MORE_INFO_MODAL_CONFIG}
          keyExtractor={(item, index) => `${item.section}-${index}`}
          renderItem={renderItem}
          contentContainerStyle={styles.Container}
          onScroll={handleScroll} // Attach the scroll handler
          scrollEventThrottle={20} // Improve responsiveness
        />
      </BottomSheetView>
    </BottomSheet>
  )
})
