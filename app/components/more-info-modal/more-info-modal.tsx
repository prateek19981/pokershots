import React, { forwardRef, useEffect, useRef } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { styles } from './more-info-modal.styles'
import { colors } from '@poker-shots/theme'
import { FAQ_TABS, INSIGHTS_TABS, ScreensMap } from '@poker-shots/constants'
import { useNavigation } from '@react-navigation/native'
import { immer } from 'zustand/middleware/immer'
import { create } from 'zustand'
import { MoreInfoStore } from '@poker-shots/screens'
import BottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet'

interface MenuItem {
  title: string
  iconName: string
  onPress?: () => void
}

interface MoreInfoModalProps {}

// MenuItem Component
const MenuItem = (props: MenuItem) => {
  const { title, iconName, onPress } = props
  return (
    <TouchableOpacity style={styles.MenuItem} onPress={onPress}>
      <Ionicons name={iconName} size={18} color={colors.palette.blue105} />
      <Text style={styles.MenuText}>{title}</Text>
    </TouchableOpacity>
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

export const MoreInfoModal = forwardRef((props: MoreInfoModalProps) => {
  const navigation = useNavigation()
  const { showMoreFilterModal, setShowMoreFilterModal } = useFilterStore()
  const bottomSheetRef = useRef()

  const navigateTo = (screenName: string, params?: {}) => {
    navigation.navigate(screenName, params)
    hideModal()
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
        <View style={styles.Container}>
          {/* Home Section */}
          <Text style={styles.Header}>Home</Text>
          <View style={styles.Row}>
            <MenuItem title="Cash Games" iconName="cash" />
            <MenuItem title="Tournaments" iconName="trophy" />
          </View>

          {/* Insights Section */}
          <Text style={styles.Header}>Insights</Text>
          <View style={styles.Row}>
            <MenuItem
              title="Opponents"
              iconName="people"
              onPress={() => navigateTo(ScreensMap.InsightsScreen.name, { tabName: INSIGHTS_TABS.opponents.name })}
            />
            <MenuItem
              title="Performance Analysis"
              iconName="analytics"
              onPress={() => navigateTo(ScreensMap.InsightsScreen.name, { tabName: INSIGHTS_TABS.performanceAnalysis.name })}
            />
          </View>
          <View style={styles.Row}>
            <MenuItem title="Search Opponents" iconName="search" onPress={() => navigateTo(ScreensMap.SearchAndCompare.name)} />
          </View>

          {/* Study Zone Section */}
          <Text style={styles.Header}>Study Zone</Text>
          <View style={styles.Row}>
            <MenuItem title="Hand Listing" iconName="bar-chart" onPress={() => navigateTo(ScreensMap.HandListingScreen.name)} />
            <MenuItem title="EV Chart" iconName="bar-chart" />
            <MenuItem title="Pre-Flop Ranges" iconName="git-branch" onPress={() => navigateTo(ScreensMap.PreflopRange.name)} />
          </View>
          <View style={styles.Row}>
            <MenuItem title="Analyse Tagged Hands" iconName="bar-chart" />
            <MenuItem title="Odds Calculator" iconName="calculator" />
          </View>

          {/* FAQ Section */}
          <Text style={styles.Header}>FAQ’s</Text>
          <View style={styles.Row}>
            <MenuItem
              title="FAQS"
              iconName="help-circle"
              onPress={() => navigateTo(ScreensMap.FAQScreen.name, { tabName: FAQ_TABS.faq.name })}
            />
            <MenuItem
              title="Glossary of Terms"
              iconName="book"
              onPress={() => navigateTo(ScreensMap.FAQScreen.name, { tabName: FAQ_TABS.glossary.name })}
            />
          </View>
        </View>
      </BottomSheetView>
    </BottomSheet>
  )
})
