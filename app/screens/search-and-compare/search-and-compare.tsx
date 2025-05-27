import React, { useCallback, useRef, useEffect, useState, JSX } from 'react'
import { View, TextInput, ActivityIndicator, Platform, TouchableOpacity } from 'react-native'
import { styles } from './search-and-compare.styles'
import { ScreenHeader, CustomFlashList, SearchListingCard, NetworkError, CustomTouchableOpacity } from '@poker-shots/components'
import { debounce, SearchListingProps } from '@poker-shots/utils'
import { Api } from '@poker-shots/services'
import Icon from '@expo/vector-icons/EvilIcons'
import { colors } from '@poker-shots/theme'
import { useInfiniteQuery } from '@tanstack/react-query'
import { Device } from '@poker-shots/utils'
import { APIError } from '@baazi-games/js-api-services/src/network/api-problem'
import { APIResult } from '@poker-shots/types'
import { SVGS } from '../../assets/svgs'

export const SearchAndCompare = (): JSX.Element => {
  const [searchValue, setSearchValue] = useState<string>('')
  const [inputText, setInputText] = useState<string>('')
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
    getNextPageParam: (lastPage) =>
      lastPage.msg?.pagination?.nextOffset < lastPage?.msg?.pagination?.totalCount && lastPage?.msg?.pagination?.nextOffset !== 0
        ? lastPage?.msg?.pagination?.nextOffset
        : undefined,
    initialPageParam: 0,
    enabled: !!searchValue
  })

  useEffect(() => {
    if (data) {
      const allResults = data.pages.flatMap((page) => page?.msg?.data)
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

  const handleClearText = () => {
    setInputText('')
    debouncedSearch('')
  }

  const handleEndReached = (): void => {
    if (hasNextPage && !isLoading) {
      fetchNextPage()
    }
  }
  const renderSearchComponent = (): JSX.Element => (
    <View style={styles.SearchContainer} onTouchStart={() => searchInputRef.current?.focus()}>
      <View style={styles.SearchBox}>
        <SVGS.SearchIcon />
        <TextInput
          ref={searchInputRef}
          style={styles.SearchInput}
          placeholder="Search by username..."
          placeholderTextColor={colors.palette.greyE9E}
          selectionColor={colors.palette.greyE9E}
          onChangeText={(text) => {
            setInputText(text)
            debouncedSearch(text)
          }}
          value={inputText}
          // clearButtonMode={Platform.OS === 'ios' ? 'while-editing' : 'never'}
        />
        {(Platform.OS === 'android' || Platform.OS === 'ios') && inputText.length > 0 && (
          <TouchableOpacity onPress={handleClearText} style={styles.clearButton}>
            <Icon name="close" size={20} color={colors.palette.greyE9E} />
          </TouchableOpacity>
        )}
      </View>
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
    <View style={styles.Container}>
      <ScreenHeader title="Search Opponent" />
      {renderSearchComponent()}
      <View style={styles.ListContainer}>
        <CustomFlashList
          data={searchResults}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          estimatedItemSize={Device.verticalScale(50)}
          containerStyle={styles.InnerList}
          contentContainerStyle={styles.ContentContainerStyle}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={renderEmptyComponent}
          ListFooterComponent={renderFooter}
        />
      </View>
    </View>
  )
}
