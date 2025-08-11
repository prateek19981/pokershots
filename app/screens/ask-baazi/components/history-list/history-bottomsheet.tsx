import BottomSheet, { BottomSheetBackdrop, BottomSheetScrollView, BottomSheetView } from '@gorhom/bottom-sheet'
import React, { forwardRef, useEffect, useRef } from 'react'
import { Text } from 'react-native'
import { useSenseiHistoryStore } from '../../../../store/sensei-history-store'
import { styles } from './history-list.styles'
import { HandCard } from '../hand-card'
import { transformHandData } from '@poker-shots/utils'

const HistoryBottomSheet = forwardRef(({ visible, onClose }: any) => {
  const bottomSheetRef = useRef<BottomSheet>(null)
  const { setExpandHistory, historyItem } = useSenseiHistoryStore()
  useEffect(() => {
    if (visible) {
      setTimeout(() => {
        bottomSheetRef.current?.snapToIndex(0)
      }, 100)
    } else {
      bottomSheetRef.current?.close()
    }
  }, [visible])

  const index = visible ? 0 : -1

  const renderBackdrop = (props) => <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.5} />

  const handleSheetChanges = (index: number) => {
    if (index === -1) onClose()
  }

  if (!historyItem) return null
  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={index}
      snapPoints={['80%']}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      onChange={handleSheetChanges}
    >
      <BottomSheetScrollView>
        <BottomSheetView style={styles.HistoryBottomSheetContainer}>
          {historyItem.is_hand_analyze ? (
            <>
              <Text style={styles.Question}>Hand Analysis</Text>
              <HandCard data={transformHandData(historyItem)} isInBottomSheet={true} />
            </>
          ) : (
            <Text style={styles.Question}>{historyItem.question}</Text>
          )}
          <Text style={styles.Response}>{historyItem.response}</Text>
        </BottomSheetView>
      </BottomSheetScrollView>
    </BottomSheet>
  )
})

export default HistoryBottomSheet
