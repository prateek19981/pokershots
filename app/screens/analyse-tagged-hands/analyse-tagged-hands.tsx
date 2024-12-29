import React, { useState, useRef, useCallback } from 'react'
import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import {
  ScreenHeader,
  HandListingCard,
  CustomFlashList,
  FilterComponent,
  CustomImage,
  CustomInfoBox,
  InfoBoxItemInterface,
  SortingModalButton
} from '@poker-shots/components'
import { styles, HAND_SESSION_ITEM_HEIGHT, INFO_BOX_HEIGHT, INFO_BOX_WIDTH } from './analyse-tagged-hands.styles'
import {
  AnalyseTaggedHandsStatic,
  handsData,
  ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM,
  ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM,
  SORT_CATEGORIES
} from './analyse-tagged-hands.props'
import { colors } from '@poker-shots/theme'
import { getImage } from '@poker-shots/assets'
import { SortingModal } from '../../components/sorting-modal-button/components'
import { useNavigation } from '@react-navigation/native'

const PBLogoComponent = () => <CustomImage source={getImage('pb_logo')} style={styles.FilterItemImage} />

const sortCategoriesList = [
  SORT_CATEGORIES.LATEST_TO_OLDEST,
  SORT_CATEGORIES.OLDEST_TO_LATEST,
  SORT_CATEGORIES.WINNINGS_MAX_TO_MIN,
  SORT_CATEGORIES.WINNINGS_MIN_TO_MAX
]

const ANALYSE_TAGGED_HANDS_FILTERS = [
  { label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.ALL, name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.ALL },
  {
    label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.TOP_HAND,
    name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.TOP_HAND,
    leftComponent: <PBLogoComponent />,
    filterItemStyle: styles.FilterImageItemContainer
  },
  {
    label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.FLUSH,
    name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.FLUSH,
    leftComponent: <PBLogoComponent />,
    filterItemStyle: styles.FilterImageItemContainer
  },
  { label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.BEST_HAND, name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.BEST_HAND },
  { label: ANALYSE_TAGGED_HANDS_FILTERS_TITLE_ENUM.BAD_BEAT_GIVEN, name: ANALYSE_TAGGED_HANDS_FILTERS_KEY_ENUM.BAD_BEAT_GIVEN }
]

const customInfoBoxTitleStyle = styles.InfoBoxTitle
const customInfoBoxValueStyle = styles.InfoBoxValue

const INFO_BOXES: InfoBoxItemInterface[] = [
  {
    value: '10',
    title: 'Number of hands',
    backgroundColor: colors.palette.purpleAFF,
    height: INFO_BOX_HEIGHT,
    width: INFO_BOX_WIDTH,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    value: '₹1089',
    title: 'Winning Amount',
    backgroundColor: colors.palette.green9B0,
    height: INFO_BOX_HEIGHT,
    width: INFO_BOX_WIDTH,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    value: '74% & 26%',
    title: 'Winning & Losing Hands',
    backgroundColor: colors.palette.yellowFAF,
    height: INFO_BOX_HEIGHT,
    width: INFO_BOX_WIDTH,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  },
  {
    value: '-38.5BB',
    title: 'Win Rate',
    backgroundColor: colors.palette.redFFC,
    height: INFO_BOX_HEIGHT,
    width: INFO_BOX_WIDTH,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle
  }
]

export const AnalyseTaggedHands = () => {
  const navigation = useNavigation()
  const [selectedSortCategory, setSelectedSortCategory] = useState<SORT_CATEGORIES>(SORT_CATEGORIES.LATEST_TO_OLDEST)
  const sortingModalRef = useRef(null)

  const onHandItemPress = useCallback((item: any, index: number): void => {
    console.log(item, index)
  }, [])

  const onHandPlayPress = useCallback((index: number): void => {
    console.log(index)
  }, [])

  const renderItem = useCallback(
    ({ item, index }): JSX.Element => (
      <HandListingCard
        data={item}
        showHandPlayIcon={true}
        onItemPress={() => onHandItemPress(item, index)}
        onHandPlayPress={() => onHandPlayPress(index)}
      />
    ),
    []
  )

  const onSortingModalShow = useRef(() => {
    sortingModalRef.current?.show()
  }).current

  const keyExtractor = (item: { handId: string }): string => item.handId

  const updateSelectedSortCategory = useRef((newSortCategory: SORT_CATEGORIES) => {
    setSelectedSortCategory(newSortCategory)
  }).current

  //TODO: [Chirayu] Icons have bg behind
  const ScreenHeaderRightComponent = () => (
    <TouchableOpacity>
      {/* <CustomImage source={getImage('edit')}  style={{ height: 16, width: 16 }}/>
      <Text>Edit</Text> */}
    </TouchableOpacity>
  )

  return (
    <>
      <View>
        <ScreenHeader title={AnalyseTaggedHandsStatic.screenHeaderTitle} rightComponent={<ScreenHeaderRightComponent />} />
        <View style={styles.FilterContainer}>
          <FilterComponent filterItems={ANALYSE_TAGGED_HANDS_FILTERS} onSelect={() => {}} />
        </View>
        <ScrollView style={styles.Container}>
          <CustomInfoBox infoBoxes={INFO_BOXES} customInfoBoxesContainerStyle={styles.InfoBoxContinerStyle} />
          <View style={styles.HandsAndSortButtonContainer}>
            <Text style={styles.HandsText}>{AnalyseTaggedHandsStatic.HandsText}</Text>
            <SortingModalButton selectedSortCategory={selectedSortCategory} onSortingModalShow={onSortingModalShow} />
          </View>
          <View>
            <CustomFlashList
              estimatedItemSize={HAND_SESSION_ITEM_HEIGHT}
              data={handsData}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              contentContainerStyle={styles.FlatListContainer}
            />
          </View>
        </ScrollView>
      </View>
      <SortingModal
        ref={sortingModalRef}
        sortCategoriesList={sortCategoriesList}
        selectedSortCategory={selectedSortCategory}
        updateSelectedSortCategory={updateSelectedSortCategory}
      />
    </>
  )
}
