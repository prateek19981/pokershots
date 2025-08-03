import React, { useCallback, useRef } from 'react'
import { Text, View } from 'react-native'
import { RivalHandListingSectionProps } from './hand-listing-section.props'
import { HAND_LISTING_SECTION_RIVAL_HANDS_HEADER_COLUMNS, RIVAL_HAND_LISTING_TOURNAMENT_HEADER_COLUMNS } from './hand-listing-section.constants'
import { RivalHandListingItem } from '../rival-hand-listing-item'
import { transformHandData } from './hand-listing-section.utils'
import { styles } from './rival-hand-listing-section.module.styles'
import './rival-hand-listing-section.web.css'
import { ScreensMap } from '@poker-shots/constants'
import { createGAEvent, GA_EVENT_NAMES } from '../../utils/ga-events'
import { useNavigation } from '@react-navigation/native'
import { useScrollEndDetection } from '../../hooks/useIntersectionObserver'

// Type definitions for Intersection Observer
declare global {
  interface Window {
    IntersectionObserver: any
  }
}

type NavigationType = any

const RivalHandListingSection = (props: RivalHandListingSectionProps) => {
  const { data, renderHeaderComponent, renderEmptyComponent, renderFooterComponent, onScroll, onEndReached, selectedGameType, onBookmarkClick, screenName, isTournament, screenNameRef, isAnalyzedTaggedHands, handleWinnerData, setIsWinnersSheetVisible } = props

  const scrollContainerRef = useRef<any>(null)
  const navigation = useNavigation<NavigationType>()

  const handleScroll = useCallback((event: React.UIEvent<any>) => {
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

  const onHandClick = useCallback((item: any) => {
    createGAEvent(GA_EVENT_NAMES.HAND_CARD_CLICKED, { screenName })
    navigation.push(ScreensMap.HandInfoScreen.name, {
      handData: item,
      selectedGameType,
      screenName,
      screenNameRef,
      isTournament,
      isRivalHand: true
    })
  }, [screenName, screenNameRef, selectedGameType, isTournament, navigation])

  const renderColumnHeader = useCallback((column) => (
    <div key={column.key} className="rival-hand-listing-flex-header-cell">
      <Text style={styles.HeaderCellText}>
        {column.label}
      </Text>
    </div>
  ), [])

  const renderFlexHeader = useCallback(() => (
    <div className="rival-hand-listing-flex-header">
      {(isTournament ? RIVAL_HAND_LISTING_TOURNAMENT_HEADER_COLUMNS : HAND_LISTING_SECTION_RIVAL_HANDS_HEADER_COLUMNS).map(renderColumnHeader)}
      <div className="rival-hand-listing-flex-sticky-header-cell">
        <Text style={styles.HeaderCellText}>
          Replay
        </Text>
      </div>
    </div>
  ), [renderColumnHeader, isTournament])

  const renderFlexBody = useCallback(() => (
    <div className="rival-hand-listing-flex-body">
      {data.map((item, index) => {
        const handDataRecord = isAnalyzedTaggedHands ? item : transformHandData(item as any)
        const isFirst = index === 0
        const isLast = index === data.length - 1

        let rowClassName = 'rival-hand-listing-flex-row'
        if (isFirst) {
          rowClassName += ' rival-hand-listing-flex-row-first'
        }
        if (isLast) {
          rowClassName += ' rival-hand-listing-flex-row-last'
        } else {
          rowClassName += ' rival-hand-listing-flex-row-middle'
        }

        return (
          <div key={item.handId} className={rowClassName} onClick={() => onHandClick(item)}>
            <RivalHandListingItem
              data={handDataRecord}
              isFirst={isFirst}
              isLast={isLast}
              selectedGameType={selectedGameType}
              onBookmarkClick={onBookmarkClick}
              screenName={screenName}
              isTournament={isTournament}
              screenNameRef={screenNameRef}
              handleWinnerData={handleWinnerData}
              setIsWinnersSheetVisible={setIsWinnersSheetVisible}
            />
          </div>
        )
      })}
      {renderFooterComponent && (
        <div className="rival-hand-listing-footer-container">
          {renderFooterComponent()}
        </div>
      )}
      <div ref={sentinelRef} className="rival-hand-listing-sentinel" />
    </div>
  ), [data, onBookmarkClick, selectedGameType, screenName, isAnalyzedTaggedHands, isTournament, handleWinnerData, setIsWinnersSheetVisible, onHandClick, sentinelRef, renderFooterComponent])

  const renderContent = useCallback(() => {
    if (!data || data.length === 0) {
      return renderEmptyComponent ? renderEmptyComponent() : null
    }

    return (
      <View style={styles.TableContainer}>
        <div
          ref={scrollContainerRef}
          className="rival-hand-listing-scroll-container"
          onScroll={handleScroll}
        >
          <div className="rival-hand-listing-flex">
            {renderFlexHeader()}
            {renderFlexBody()}
          </div>
        </div>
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