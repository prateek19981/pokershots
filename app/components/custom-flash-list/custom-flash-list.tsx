import React, { JSX, memo } from 'react'
import { Text, View } from 'react-native'
import { Device } from '@poker-shots/utils'
import { LoadProgress } from '../load-progress'
import { CustomFlashListProps } from './custom-flash-list.props'
import { styles } from './custom-flash-list.styles'
import { FlashList } from '@shopify/flash-list'

const width = Device.screenWidth

export const CustomFlashList = memo((props: CustomFlashListProps) => {
  const {
    data,
    isLoading = false,
    listHeight = '100%',
    listWidth = width,
    isRefreshing = false,
    refreshControl,
    onRefresh,
    renderItem,
    estimatedItemSize = 50,
    keyExtractor,
    ItemSeparatorComponent,
    ListEmptyComponent,
    ListHeaderComponent,
    ListFooterComponent,
    loaderComponent,
    contentContainerStyle,
    containerStyle,
    onEndReached,
    onScroll,
    onEndReachedThreshold,
    emptyListTitle,
    emptyListMessage,
    emptyListImage,
    showsVerticalScrollIndicator = false,
    showsHorizontalScrollIndicator = false,
    scrollEventThrottle = 16,
    stickyHeaderIndices,
    initialScrollIndex,
    onLayout,
    keyboardShouldPersistTaps = 'never',
    onViewableItemsChanged,
    extraData,
    horizontal = false,
    nestedScrollEnabled = false
  } = props

  const renderEmptyComponent = (): JSX.Element => {
    if (ListEmptyComponent) {
      if (typeof ListEmptyComponent === 'function') {
        return <ListEmptyComponent />
      } else {
        return ListEmptyComponent
      }
    } else {
      return (
        <View style={styles.FlashListEmptyView}>
          {/* TODO: Add lottie */}
          <Text>Error</Text>
        </View>
      )
    }
  }

  const DefaultFooterComponent = (): JSX.Element => <View style={styles.FlashListFooterView} />

  const LoaderComponent = (): JSX.Element => loaderComponent || <LoadProgress absoluteCenter={true} visible />

  return (
    <>
      <View onLayout={onLayout} style={[{ height: listHeight, width: listWidth }, containerStyle]}>
        <FlashList
          refreshing={isRefreshing}
          data={data}
          renderItem={renderItem}
          onRefresh={onRefresh}
          refreshControl={refreshControl}
          estimatedItemSize={estimatedItemSize}
          ListEmptyComponent={isLoading ? null : renderEmptyComponent}
          keyExtractor={keyExtractor}
          ListFooterComponent={ListFooterComponent || DefaultFooterComponent}
          ListHeaderComponent={ListHeaderComponent}
          ItemSeparatorComponent={ItemSeparatorComponent}
          contentContainerStyle={contentContainerStyle}
          onEndReached={onEndReached}
          onScroll={onScroll}
          horizontal={horizontal}
          scrollEventThrottle={scrollEventThrottle}
          onEndReachedThreshold={onEndReachedThreshold}
          showsVerticalScrollIndicator={showsVerticalScrollIndicator}
          showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
          stickyHeaderIndices={stickyHeaderIndices}
          initialScrollIndex={initialScrollIndex}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          onViewableItemsChanged={onViewableItemsChanged}
          extraData={extraData}
          nestedScrollEnabled={nestedScrollEnabled}
        />
      </View>
      {isLoading ? <LoaderComponent /> : null}
    </>
  )
})
