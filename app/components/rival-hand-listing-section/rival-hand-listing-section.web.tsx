import React, { useCallback, useRef } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent, ScrollView, Text, View } from 'react-native'
import { RivalHandListingItem } from '../rival-hand-listing-item'
import { transformHandData } from '../hand-listing-section/hand-listing-section.utils'
import { styles } from './rival-hand-listing-section.module.styles'
import { useScrollEndDetection } from '../../hooks'
import { RivalHandListingSectionProps } from './rival-hand-listing-section.props'
import { HAND_LISTING_SECTION_RIVAL_HANDS_HEADER_COLUMNS, RIVAL_HAND_LISTING_TOURNAMENT_HEADER_COLUMNS } from './rival-hand-listing-section.constants'

const RivalHandListingSection = (props: RivalHandListingSectionProps) => {
  const { data, renderHeaderComponent, renderEmptyComponent, renderFooterComponent, onScroll, onEndReached, selectedGameType, onBookmarkClick, screenName, isTournament, screenNameRef, isAnalyzedTaggedHands, handleWinnerData, setIsWinnersSheetVisible } = props

  const scrollContainerRef = useRef<any>(null)
  const columns = isTournament ? RIVAL_HAND_LISTING_TOURNAMENT_HEADER_COLUMNS : HAND_LISTING_SECTION_RIVAL_HANDS_HEADER_COLUMNS
  const isDataEmpty = !data || data?.length === 0

  const handleScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (onScroll) {
      onScroll(event as any)
    }
  }, [onScroll])

  const { ref: sentinelRef } = useScrollEndDetection(onEndReached, {
    root: scrollContainerRef.current,
    rootMargin: '100px',
    threshold: 0.1,
    enabled: !!onEndReached
  })

  const renderColumnHeader = useCallback((column) => (
    <View key={column.key} style={styles.TableHeaderCell}>
      <Text style={styles.HeaderCellText}>
        {column.label}
      </Text>
    </View>
  ), [])

  const renderFlexHeader = useCallback(() => (
    <View style={styles.TableHeader}>
      {columns.map(renderColumnHeader)}
      <View style={styles.TableHeaderCellSticky}>
        <Text style={styles.HeaderCellText}>
          Replay
        </Text>
      </View>
    </View>
  ), [renderColumnHeader, columns])

  const renderFlexBody = useCallback(() => (
    <View style={styles.TableBody}>
      {data.map((item, index) => {
        const handDataRecord = isAnalyzedTaggedHands ? item : transformHandData(item as any)
        const isFirst = index === 0
        const isLast = index === data.length - 1
        return (
          <RivalHandListingItem
            key={item.handId}
            data={handDataRecord}
            isFirst={isFirst}
            selectedGameType={selectedGameType}
            onBookmarkClick={onBookmarkClick}
            screenName={screenName}
            isTournament={isTournament}
            screenNameRef={screenNameRef}
            handleWinnerData={handleWinnerData}
            setIsWinnersSheetVisible={setIsWinnersSheetVisible}
            isLast={isLast}
          />
        )
      })}
      <View style={styles.TableFooter}>
        {renderFooterComponent()}
      </View>
      <View ref={sentinelRef} style={styles.TableSentinel} />
    </View>
  ), [data, onBookmarkClick, selectedGameType, screenName, isAnalyzedTaggedHands, isTournament, handleWinnerData, setIsWinnersSheetVisible, sentinelRef, renderFooterComponent])

  const renderContent = useCallback(() => {
    if (isDataEmpty) {
      return renderEmptyComponent()
    }

    return (
      <View style={styles.TableContainer}>
        <ScrollView ref={scrollContainerRef} style={styles.ScrollContainer} onScroll={handleScroll} scrollEventThrottle={16}>
          <View style={styles.ScrollContainerContent}>
            {renderFlexHeader()}
            {renderFlexBody()}
          </View>
        </ScrollView>
      </View>
    )
  }, [data, renderEmptyComponent, renderFlexHeader, renderFlexBody, handleScroll])

  return (
    <View style={styles.Wrapper}>
      {renderHeaderComponent && renderHeaderComponent()}
      {renderContent()}
    </View>
  )
}

export default RivalHandListingSection