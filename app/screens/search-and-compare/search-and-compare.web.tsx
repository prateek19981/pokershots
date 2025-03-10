import React, { useCallback, useRef, useEffect, useState, JSX } from 'react'
import { View, TextInput, ActivityIndicator } from 'react-native'
import { webStyles, styles, flashListStyles } from './search-and-compare.module.styles'
import {  CustomFlashList, SearchListingCard, NetworkError } from '@poker-shots/components'
import { debounce, SearchListingProps } from '@poker-shots/utils'
import { Api } from '@poker-shots/services'
import { colors } from '@poker-shots/theme'
import { useInfiniteQuery } from '@tanstack/react-query'
import { Device } from '@poker-shots/utils'
import { APIError } from '@baazi-games/js-api-services/src/network/api-problem'
import { APIResult } from '@poker-shots/types'
import { SVGS } from '../../assets/svgs'
import WebHeader from '../../components/web-header'

export const SearchAndCompare = (): JSX.Element => {
  const [searchValue, setSearchValue] = useState<string>('')
  const [searchResults, setSearchResults] = useState<SearchListingProps[]>([])
  const searchInputRef = useRef<TextInput>(null)

  const fetchSearchData = async ({ pageParam = 0 }: { pageParam: number }): Promise<APIResult | APIError> => {
    const payload = {
      query: searchValue,
      offset: pageParam / 30,
      limit: 30
    }
    const result = await Api.getSearchResult(payload)
    return result
  }

  const { data, isLoading, fetchNextPage, hasNextPage, isError, refetch } = useInfiniteQuery({
    queryKey: ['search-and-compare', searchValue],
    queryFn: ({ pageParam = 0 }) => fetchSearchData({ pageParam }),
    getNextPageParam: (lastPage) => {
      if ('msg' in lastPage) {
        const { pagination } = lastPage.msg
        return pagination?.nextOffset < pagination?.totalCount && pagination?.nextOffset !== 0
          ? pagination.nextOffset
          : undefined
      }
      return undefined
    },
    initialPageParam: 0,
    enabled: !!searchValue
  })

  useEffect(() => {
    if (data) {
      const allResults = data.pages.flatMap((page) => {
        if ('msg' in page) {
          return page.msg.data || []
        }
        return []
      })
      setSearchResults(allResults)
    }
  }, [data])

  useEffect(() => {
    refetch()
  }, [refetch])

  const debouncedSearch = debounce((text: string) => {
    if (text.length >= 3 || text.length === 0) {
      setSearchValue(text)
      refetch()
    }
  }, 300)

  const handleEndReached = (): void => {
    if (hasNextPage && !isLoading) {
      fetchNextPage()
    }
  }

  const renderSearchComponent = (): JSX.Element => (
    <View
      style={styles.SearchContainer}
      onTouchStart={() => searchInputRef.current?.focus()}
      onClick={() => searchInputRef.current?.focus()}
    >
      <View style={styles.SearchIcon}><SVGS.SearchIcon /></View>
      <TextInput
        ref={searchInputRef}
        style={styles.SearchInput}
        placeholder="Search by username..."
        placeholderTextColor={colors.palette.greyE9E}
        selectionColor={colors.palette.greyE9E}
        onChangeText={(text) => debouncedSearch(text)}
      />
    </View>
  )

  const renderItem = useCallback(({ item }: { item: any }) => <SearchListingCard data={item} />, [])

  const renderEmptyComponent = useCallback(
    () => (
      <View style={styles.EmptyContainer}>
        <ActivityIndicator size={'large'} />
      </View>
    ),
    []
  )

  const renderFooter = useCallback(() => {
    if (!isLoading && hasNextPage)
      return (
        <View style={styles.Footer}>
          <ActivityIndicator size="small" color={colors.palette.black00} />
        </View>
      )
  }, [hasNextPage, isLoading])

  if (isError && !data) return <NetworkError onRetry={refetch} />
  return (
    <div style={webStyles.Container}>
      <WebHeader title="Search and Compare" rightComponent={renderSearchComponent()} />
      <div style={webStyles.ListContainer}>
        <CustomFlashList
          data={searchResults}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          estimatedItemSize={Device.verticalScale(50)}
          containerStyle={flashListStyles.InnerList}
          contentContainerStyle={styles.ContentContainerStyle}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={renderEmptyComponent}
          ListFooterComponent={renderFooter}
        />
      </div>
    </div>
  )
}
