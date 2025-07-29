import React, { useCallback, useMemo } from 'react'
import { FlatList, ScrollView, Text, View } from 'react-native'
import { styles } from './hand-listing-section.module.styles'
import { HandListingSectionProps, HandRecord } from './hand-listing-section.types'
import { HAND_LISTING_SECTION_HEADER_COLUMNS, HAND_LISTING_SECTION_TOURNAMENT_HEADER_COLUMNS, HAND_SESSION_ITEM_HEIGHT } from './hand-listing-section.constants'
import HandListingItem from '../hand-listing-item/hand-listing-item.web'
import { transformHandData } from './hand-listing-section.utils'

const HandListingSection = (props: HandListingSectionProps) => {

  const { data, renderHeaderComponent, renderEmptyComponent, renderFooterComponent, onScroll, onEndReached, selectedGameType, onBookmarkClick, isTagBookmarked, screenName, isTournament, screenNameRef, isAnalyzedTaggedHands } = props

  const keyExtractor = useCallback((item: HandRecord) => item.handId || item._source.hand_id.toString(), [])

  const extraProps = useMemo(() => [isTagBookmarked], [isTagBookmarked])

  const renderHandItem = useCallback(({ item, index }: { item: HandRecord; index: number }) => {

    const handDataRecord = isAnalyzedTaggedHands ? item : transformHandData(item)

    return <HandListingItem
      data={handDataRecord}
      isFirst={index === 0}
      isLast={index === data.length - 1}
      selectedGameType={selectedGameType}
      onBookmarkClick={onBookmarkClick}
      screenName={screenName}
      isTournament={isTournament}
      screenNameRef={screenNameRef}
    />

  }, [data.length, onBookmarkClick, selectedGameType, screenName, isAnalyzedTaggedHands, isTournament])

  return (
    <View style={styles.Wrapper}>
      {renderHeaderComponent && renderHeaderComponent()}
      <View style={styles.ListContainer}>
        <View style={styles.HeaderRow}>
          {(isTournament
            ? HAND_LISTING_SECTION_TOURNAMENT_HEADER_COLUMNS
            : HAND_LISTING_SECTION_HEADER_COLUMNS).map((column) => (
            <Text key={column.key} style={styles.HeaderColumn}>
              {column.label}
            </Text>
          ))}
        </View>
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