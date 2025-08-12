import React, { useCallback, useMemo } from 'react'
import { FlatList, ScrollView, Text, View } from 'react-native'
import { styles } from './hand-listing-section.module.styles'
import { HandListingSectionProps, HandRecord } from './hand-listing-section.props'
import { HAND_LISTING_SECTION_HEADER_COLUMNS, HAND_LISTING_SECTION_TOURNAMENT_HEADER_COLUMNS, HAND_SESSION_ITEM_HEIGHT } from './hand-listing-section.constants'
import { HandListingItem } from '../hand-listing-item'
import { transformHandData } from './hand-listing-section.utils'

const HandListingSection = (props: HandListingSectionProps) => {

  const { data, renderHeaderComponent, renderEmptyComponent, renderFooterComponent, onScroll, onEndReached, selectedGameType, onBookmarkClick, isTagBookmarked, screenName, isTournament, screenNameRef, isAnalyzedTaggedHands } = props

  const keyExtractor = useCallback((item: HandRecord) => item.handId || item._source.hand_id.toString(), [])

  const extraProps = useMemo(() => [isTagBookmarked], [isTagBookmarked])
  const handListingColumns = isTournament ? HAND_LISTING_SECTION_TOURNAMENT_HEADER_COLUMNS : HAND_LISTING_SECTION_HEADER_COLUMNS

  const renderHandItem = useCallback(({ item, index }: { item: HandRecord; index: number }) => {

    const handDataRecord = isAnalyzedTaggedHands ? item : transformHandData(item)

    const isFirst = index === 0
    const isLast = index === data.length - 1

    return <HandListingItem
      data={handDataRecord}
      isFirst={isFirst}
      isLast={isLast}
      selectedGameType={selectedGameType}
      onBookmarkClick={onBookmarkClick}
      screenName={screenName}
      isTournament={isTournament}
      screenNameRef={screenNameRef}
    />

  }, [data.length, onBookmarkClick, selectedGameType, screenName, isAnalyzedTaggedHands, isTournament])

  const renderColumn = useCallback((column) => (
    <Text key={column.key} style={[styles.HeaderColumn, column.key === 'game-features' && styles.gameFeatures]}>
      {column.label}
    </Text>
  ), [])

  const renderColumnHeaderComponent = useCallback(() => (<View style={styles.HeaderContainer}>
    <View style={styles.HeaderRow}>
      {handListingColumns.map(renderColumn)}
    </View>
    <View>
      <Text style={styles.HeaderColumn}>
        Replay
      </Text>
    </View>
  </View>
  ), [handListingColumns, renderColumn])

  return (
    <View style={styles.Wrapper}>
      {renderHeaderComponent && renderHeaderComponent()}
      <View style={styles.ListContainer}>
        {renderColumnHeaderComponent()}
        <ScrollView style={styles.ScrollView}>
          <View style={styles.HandItemContainer}>
            <FlatList
              estimatedItemSize={HAND_SESSION_ITEM_HEIGHT}
              data={data}
              onEndReachedThreshold={0.5}
              keyExtractor={keyExtractor}
              nestedScrollEnabled={true}
              ListEmptyComponent={renderEmptyComponent}
              ListFooterComponent={renderFooterComponent}
              onScroll={onScroll}
              renderItem={renderHandItem}
              onEndReached={onEndReached}
              style={styles.FlatList}
              extraData={extraProps}
            />
          </View>
        </ScrollView>
      </View>
    </View>
  )
}

export default HandListingSection