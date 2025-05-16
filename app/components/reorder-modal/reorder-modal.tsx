import React, { useRef, useState, useImperativeHandle, forwardRef, Ref, useEffect, useCallback } from 'react'
import { View, Text } from 'react-native'
import { ModalType, SwipeModal, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import DraggableFlatList, { ScaleDecorator } from 'react-native-draggable-flatlist'
import { CustomTouchableOpacity } from '@poker-shots/components'
import { SVGS } from '@poker-shots/assets'
import { styles } from './reorder-modal.styles'
import { Portal } from '@gorhom/portal'

export interface ReorderModalRef {
  show: () => void
  hide: () => void
}

interface ChartsDataInterface {
  key: string
  data: any
  isLoading: boolean
  chartName: string
}

interface ReorderModal {
  chartsList: ChartsDataInterface
  handleApplyReorder: (ChartsDataInterface) => void
}

export const ReorderModal = forwardRef((props: ReorderModal, ref: Ref<ReorderModalRef>) => {
  const { chartsList, handleApplyReorder } = props
  const modalRef = useRef<SwipeModalRef>(null)
  const [data, setData] = useState(chartsList || [])
  const [prevData, setPrevData] = useState(chartsList || [])

  useEffect(() => {
    setData(chartsList)
    setPrevData(chartsList)
  }, [chartsList])

  const hide = (): void => {
    modalRef.current?.hide()
  }
  const show = (): void => {
    modalRef.current?.show()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  const renderItem = useCallback(
    ({ item, drag, isActive }) => (
      <ScaleDecorator>
        <CustomTouchableOpacity onPressIn={drag} disabled={isActive}>
          <View key={item.key} style={styles.DraggableItemContainer}>
            <Text style={styles.DraggableItemText}>{item?.data?.title}</Text>
            <SVGS.DragIcon />
          </View>
        </CustomTouchableOpacity>
      </ScaleDecorator>
    ),
    []
  )

  const handleReset = () => {
    setData(prevData)
    hide()
  }

  const handleApply = () => {
    handleApplyReorder(data)
    hide()
  }

  const hasChanged = JSON.stringify(prevData) !== JSON.stringify(data)

  return (
    <Portal>
      <SwipeModal
        tag={'ReorderModal'}
        ref={modalRef}
        isVisible={false}
        showHeader={false}
        slideDirection={'bottom'}
        onModalHide={hide}
        onBackdropPress={hide}
        containerStyle={styles.ModalContainer}
        animationOffset={-500}
        modalType={ModalType.ANIMATED}
      >
        <View style={styles.Container}>
          <View style={styles.HeaderContainer}>
            <Text style={styles.HeaderText}>Reorder Sections</Text>
            <Text style={styles.SubHeaderText}>Drag Up and Down to Reorder sections</Text>
          </View>
          <DraggableFlatList
            data={data}
            activationDistance={10}
            keyExtractor={(item) => item.key}
            onDragEnd={({ data }) => setData(data)}
            renderItem={renderItem}
          />
          <View style={styles.ModalButtonContainer}>
            <View style={styles.ModalButtonInnerContainer}>
              <View style={styles.ResetButton}>
                <CustomTouchableOpacity style={styles.ResetChangesButtonContainer} onPress={handleReset}>
                  <Text style={styles.ResetFilter}>Reset</Text>
                </CustomTouchableOpacity>
              </View>
              <View style={styles.ApplyButton}>
                <CustomTouchableOpacity
                  disabled={!hasChanged}
                  style={!hasChanged ? styles.DisabledButton : styles.ApplyChangesButtonContainer}
                  onPress={handleApply}
                >
                  <Text style={[styles.ApplyFilter, !hasChanged && styles.DisabledText]}>Save</Text>
                </CustomTouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </SwipeModal>
    </Portal>
  )
})
