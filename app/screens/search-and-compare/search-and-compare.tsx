/* eslint-disable no-undef */
import React, { JSX, useCallback, useRef } from 'react'
import { styles } from './search-and-compare.styles'
import { ScreenHeader } from 'app/components/screen-header'
import { TextInput, View } from 'react-native'
import { colors } from 'app/theme/colors'
import Icon from '@expo/vector-icons/EvilIcons'
import { debounce } from 'app/utils/common'
import { CustomFlashList } from 'app/components/custom-flash-list/custom-flash-list'
import { SearchListing, SearchListingProps } from 'app/utils/mockData'
import { SearchListingCard } from 'app/components/search-listing-card'
import { Device } from 'app/utils/device'

export const SearchAndCompare = (): JSX.Element => {
  const searchValueRef = useRef<string>('')

  const debouncedSearch = debounce((text: string) => {
    searchValueRef.current = text
    console.log('Search Value:', searchValueRef.current)
    // TODO [Ankit] : API Integration
  }, 300)

  const renderSearchComponent = (): JSX.Element => (
    <View style={styles.SearchContainer}>
      <View style={styles.SearchBox}>
        <Icon name="search" color={colors.palette.white} size={22} />
        <TextInput
          style={styles.SearchInput}
          placeholder="Search by username..."
          placeholderTextColor={colors.palette.greyE9E}
          selectionColor={colors.palette.greyE9E}
          onChangeText={(text) => debouncedSearch(text)}
        />
      </View>
    </View>
  )

  const renderItem = useCallback(({item, index}: {item: SearchListingProps; index: number}) => (
    <SearchListingCard data={item} key ={index} />
  ), [])

  const renderSeperator = useCallback(() => (
    <View  style = {styles.Seperator}/>
  ), [])

  return (
    <View style={styles.Container}>
      <ScreenHeader title="Search and Compare" />
      {renderSearchComponent()}

      <View style = {styles.ListContainer}>
        <CustomFlashList data = {SearchListing}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          estimatedItemSize={Device.verticalScale(50)}
          containerStyle = {styles.InnerList}
          ItemSeparatorComponent={renderSeperator}
        />
      </View>
    </View>
  )
}
