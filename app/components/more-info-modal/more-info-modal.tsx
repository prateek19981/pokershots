import React, { forwardRef, useEffect, useRef } from 'react'
import { View, Text, BackHandler } from 'react-native'
import { styles } from './more-info-modal.styles'
import { useNavigation } from '@react-navigation/native'
import { immer } from 'zustand/middleware/immer'
import { create } from 'zustand'
import { MoreInfoStore } from '@poker-shots/screens'
import BottomSheet, { BottomSheetBackdrop, BottomSheetView, BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { MORE_INFO_MODAL_CONFIG } from './more-info-modal.constants'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { Portal } from '@gorhom/portal'

interface MenuItem {
  title: string
  IconComponent: React.FC
  onPress?: () => void
}

// MenuItem Component
const MenuItem = (props: MenuItem) => {
  const { title, onPress, IconComponent } = props
  const handlePress = () => {
    if (onPress) {
      createGAEvent(GA_EVENT_NAMES.BOTTOM_NAVIGATION_ITEM_CLICKED, { value: title })
      onPress()
    }
  }
  return (
    <CustomTouchableOpacity style={styles.MenuItem} onPress={handlePress}>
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

  useEffect(() => {
    if (!showMoreFilterModal) return

    const onBackPress = () => {
      hideModal()
      return true
    }

    BackHandler.addEventListener('hardwareBackPress', onBackPress)
    return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress)
  }, [showMoreFilterModal, hideModal])

  return (
    <Portal>
      <BottomSheet
        index={-1}
        ref={bottomSheetRef}
        onChange={handleSheetChanges}
        snapPoints={['70%']}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView>
          <BottomSheetFlatList
            data={MORE_INFO_MODAL_CONFIG}
            keyExtractor={(item, index) => `${item.section}-${index}`}
            renderItem={renderItem}
            contentContainerStyle={styles.Container}
            nestedScrollEnabled={true}
          />
        </BottomSheetView>
      </BottomSheet>
    </Portal>
  )
})
