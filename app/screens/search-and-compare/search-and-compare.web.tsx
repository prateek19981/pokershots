import React, { useCallback, useRef, useEffect, useState, JSX } from 'react'
import { View, TextInput, ActivityIndicator } from 'react-native'
import styles from './search-and-compare.module.css'
import { CustomFlashList, SearchListingCard, NetworkError } from '@poker-shots/components'
import { debounce, SearchListingProps } from '@poker-shots/utils'
import { Api } from '@poker-shots/services'
import { colors } from '@poker-shots/theme'
import { useInfiniteQuery } from '@tanstack/react-query'
import { Device } from '@poker-shots/utils'
import { APIError } from '@baazi-games/js-api-services/src/network/api-problem'
import { APIResult } from '@poker-shots/types'
import { SVGS } from '../../assets/svgs'
import WebHeader from '../../components/web-header'

interface SearchAndCompareProps {
  route?: {
    params?: {
      fromInsights?: boolean
    }
  }
}

export const SearchAndCompare = ({ route }: SearchAndCompareProps): JSX.Element => {
  const { fromInsights } = route?.params || {}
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
        return pagination?.nextOffset < pagination?.totalCount && pagination?.nextOffset !== 0 ? pagination.nextOffset : undefined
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
    <div className={styles.searchContainer} onClick={() => searchInputRef.current?.focus()}>
      <div className={styles.searchIcon}>
        <SVGS.SearchIcon />
      </div>
      <input
        ref={searchInputRef}
        className={styles.searchInput}
        type="text"
        value={searchValue}
        placeholder="Search by username..."
        onChange={(e) => {
          const text = e.target.value
          setSearchValue(text)
          debouncedSearch(text)
        }}
      />
      {searchValue && (
        <button
          className={styles.clearButton}
          onClick={() => {
            setSearchValue('')
            debouncedSearch('')
            searchInputRef.current?.focus()
          }}
        >
          ×
        </button>
      )}
    </div>
  )

  const renderItem = useCallback(({ item }: { item: any }) => <SearchListingCard data={item} />, [])

  const renderEmptyComponent = useCallback(
    () => (
      <div className={styles.emptyContainer}>
        <ActivityIndicator size={'large'} />
      </div>
    ),
    []
  )

  const renderFooter = useCallback(() => {
    if (!isLoading && hasNextPage)
      return (
        <div className={styles.footer}>
          <ActivityIndicator size="small" color={colors.palette.black00} />
        </div>
      )
  }, [hasNextPage, isLoading])

  if (isError && !data) return <NetworkError onRetry={refetch} />
  return (
    <div className={styles.container}>
      <WebHeader title="Search Opponents" rightComponent={renderSearchComponent()} shouldSHowBackButton={fromInsights} />
      <div className={styles.listContainer}>
        <div className={styles.scrollView}>
          <CustomFlashList
            data={searchResults}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            estimatedItemSize={Device.verticalScale(50)}
            containerStyle={{ paddingLeft: Device.horizontalScale(12), paddingRight: Device.horizontalScale(12) }}
            contentContainerStyle={styles.contentContainerStyle}
            onEndReached={handleEndReached}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={renderEmptyComponent}
            ListFooterComponent={renderFooter}
          />
        </div>
      </div>
    </div>
  )
}
