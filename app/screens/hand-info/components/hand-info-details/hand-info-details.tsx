import React, { JSX, useCallback, useMemo, useRef, useState, memo } from 'react'
import { Text, View, FlatList } from 'react-native'
import {
  CustomImage,
  DoubleDeckerCard,
  FilterComponent,
  FilterOptions,
  OverlapCardHolder,
  Tags,
  TagsDetailsItem
} from '@poker-shots/components'
import { colors } from '@poker-shots/theme'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

import { getIsWeb, transformCardMapping } from '@poker-shots/utils'
import { HandInfoSummary } from '../hand-info-summary'

import { styles } from './hand-info-details.styles'
import { ThemeColor, HAND_INFO_FILTER_OPTIONS } from './hand-info-details.props'
import { getRitIcon } from './hand-info-details.helpers'

const actionThemeColor = (action: string): ThemeColor => {
  switch (action) {
    case 'CALL':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'RAISE':
      return { backgroundColor: colors.palette.orangeC2, color: colors.palette.white }
    case 'FOLD':
      return { backgroundColor: colors.palette.green366, color: colors.palette.white }
    case 'ALLIN':
      return { backgroundColor: colors.palette.redA9, color: colors.palette.white }
    case 'CHECK':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'SB':
      return { backgroundColor: colors.palette.blueEC9, color: colors.palette.white }
    case 'BB':
      return { backgroundColor: colors.palette.blueEC9, color: colors.palette.white }
    case 'STRADDLE':
      return { backgroundColor: colors.palette.blueEC9, color: colors.palette.white }
    default:
      return { backgroundColor: colors.palette.grey777, color: colors.palette.white }
  }
}

const DetailRow = (props): JSX.Element => {
  const { action, position, username, amount_bb, isLastItem } = props

  const actionText = action?.length < 3 ? action : action?.charAt(0)?.toUpperCase() + action?.slice(1)?.toLowerCase()

  const { backgroundColor, color } = actionThemeColor(action)

  return (
    <View style={[styles.DetailRowContainer, isLastItem && styles.DetailRowLastItem]}>
      <View style={styles.UsernamePositionContainer}>
        <View style={styles.ActionTextContainer}>
          <Text style={styles.ActionText}>{position}</Text>
        </View>
        <Text style={styles.UsernameText} numberOfLines={1}>
          {username}
        </Text>
      </View>
      <View style={styles.UserActionBetContainer}>
        <View style={[styles.UserActionTextContainer, { backgroundColor }]}>
          <Text style={[styles.UserActionText, { color }]}>{actionText?.replace('Allin', 'All In')}</Text>
        </View>
        <Text style={styles.ChipText}>{`${amount_bb}BB`}</Text>
      </View>
    </View>
  )
}

const DetailItem = (props): JSX.Element => {
  const { big_blind, usersAction, tableCards, type, handData, playerActionRit } = props
  const {
    splashAmount,
    megaSplashDropped,
    isBombPot,
    bombAnte,
    doubleBoardCards,
    rit_game,
    splash_details: handSplashData,
    ante,
    is_bompot
  } = handData

  const newTableCards = Array.isArray(tableCards) ? tableCards : typeof tableCards === 'string' ? [tableCards] : []
  const shouldShowSpashTag = Number(handSplashData?.splash_drop_amount) > 0

  const filteredTableCards = newTableCards?.filter((card) => card !== 'folded')
  const totalSplashAmount = handSplashData?.splash_drop_amount
  const numberOfUsers = handSplashData?.no_users_receiving_shared_bonus
  const isNotPreFlop = tableCards?.length && type !== 'Pre-Flop'

  const HeaderComponent = (): JSX.Element => {
    const shouldShowRitIcon = playerActionRit?.length > 0 && type !== 'Pre-Flop'
    const ritIcon = getRitIcon(rit_game)
    const shouldShowPreFlopCards = splashAmount || isBombPot || shouldShowSpashTag || is_bompot

    const renderSplashTags = () => (
      <View style={styles.container}>
        <View style={styles.buttonRow}>
          {shouldShowSpashTag && (
            <View style={styles.pill}>
              <Text style={styles.label}>SPLASH</Text>
              <Text style={styles.value}>{totalSplashAmount}</Text>
            </View>
          )}
          {is_bompot && (
            <View style={styles.pill}>
              <Text style={styles.label}>BOMB POT</Text>
              <Text style={styles.value}>{`${ante}BB Ante`}</Text>
            </View>
          )}
        </View>
        {shouldShowSpashTag && <Text style={styles.subtext}>{`${totalSplashAmount} Splash divided among ${numberOfUsers} players`}</Text>}
      </View>
    )

    return (
      <View style={[styles.ItemHeaderContainer, shouldShowSpashTag && styles.extendedItemHeaderContainer]}>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.ItemHeaderText}>{type}</Text>
          {shouldShowRitIcon && <CustomImage source={ritIcon} contentFit={'contain'} style={styles.RitIcon} />}
        </View>
        {isNotPreFlop
          ? (
            <OverlapCardHolder
              cards={[transformCardMapping(filteredTableCards), doubleBoardCards?.slice(0, filteredTableCards?.length)]}
              style={styles.OverLapCardContainer}
              cardHeight={30}
              cardWidth={20}
              cardOverlapLeftMargin={18}
              isBoardCard={true}
              noCardVisible={false}
              isDoubleBoard={doubleBoardCards?.length}
            />
          )
          : shouldShowPreFlopCards
            ? (
              <View style={styles.PreflopHeaderContainer}>
                {renderSplashTags()}
                {splashAmount
                  ? (
                    <View style={styles.SplashDetailHeaderContainer}>
                      <Text ellipsizeMode={'tail'} style={styles.SplashType}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH`}</Text>
                      <Text ellipsizeMode={'tail'} style={styles.SplashAmount}>
                        {convertNumberToCommasKLC(splashAmount, false, true)}
                      </Text>
                    </View>
                  )
                  : null}
                {isBombPot
                  ? (
                    <View style={styles.SplashDetailHeaderContainer}>
                      <Text ellipsizeMode={'tail'} style={styles.SplashType}>
                        BOMB POT
                      </Text>
                      <Text ellipsizeMode={'tail'} style={styles.SplashAmount}>{`${bombAnte / big_blind}BB Ante`}</Text>
                    </View>
                  )
                  : null}
              </View>
            )
            : null}
      </View>
    )
  }

  const MainComponent = (): JSX.Element => (
    <>
      {usersAction.length
        ? (
          <View style={styles.ItemBodyContainer}>
            {usersAction?.map((item, index) => (
              <DetailRow key={index} isLastItem={usersAction?.length - 1 === index} {...item} bigBlind={big_blind} />
            ))}
          </View>
        )
        : null}
    </>
  )

  return (
    <DoubleDeckerCard topContainerComponent={<HeaderComponent />} mainInfoComponent={<MainComponent />} customStyles={styles.DetailCard} />
  )
}

interface DetailProps {
  handInfoDetails: any
  tagsDetails?: Array<TagsDetailsItem>
}

const arePropsEqual = (prevProps: DetailProps, nextProps: DetailProps) =>
  prevProps.handInfoDetails === nextProps.handInfoDetails && prevProps.tagsDetails === nextProps.tagsDetails

export const HandInfoDetails = memo((props: DetailProps) => {
  const { tagsDetails = [], handInfoDetails } = props
  const { big_blind } = handInfoDetails || {}

  const flop = {
    tableCards: handInfoDetails?.details?.flop.board_cards,
    usersAction: handInfoDetails?.details?.flop.actions,
    playerActionRit: handInfoDetails?.player_action_rit || []
  }

  const preFlop = {
    tableCards: handInfoDetails?.details?.preflop.board_cards,
    usersAction: handInfoDetails?.details?.preflop.actions,
    playerActionRit: handInfoDetails?.player_action_rit || []
  }

  const river = {
    tableCards: handInfoDetails?.details?.river.board_cards,
    usersAction: handInfoDetails?.details?.river.actions,
    playerActionRit: handInfoDetails?.player_action_rit || []
  }

  const turn = {
    tableCards: handInfoDetails?.details?.turn.board_cards,
    usersAction: handInfoDetails?.details?.turn.actions,
    playerActionRit: handInfoDetails?.player_action_rit || []
  }

  const flatListRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('')
  const isScrollTriggeredByFilterClick = useRef<boolean | null>(null)

  const [sections, filters] = useMemo(() => {
    const sectionsArr: Array<ObjectType> = []
    const filtersArr: Array<FilterOptions> = []
    if (preFlop?.usersAction?.length) {
      sectionsArr?.push({ key: 'preFlop', data: preFlop, type: 'Pre-Flop' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.preflop)
    }
    if (flop?.usersAction?.length) {
      sectionsArr?.push({ key: 'flop', data: flop, type: 'Flop' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.flop)
    }
    if (turn?.usersAction?.length) {
      sectionsArr?.push({ key: 'turn', data: turn, type: 'Turn' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.turn)
    }
    if (river?.usersAction?.length) {
      sectionsArr?.push({ key: 'river', data: river, type: 'River' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.river)
    }

    sectionsArr.push({ key: 'overview', data: handInfoDetails, type: 'Overview' })
    filtersArr.push(HAND_INFO_FILTER_OPTIONS.overview)
    return [sectionsArr, filtersArr]
  }, [flop, preFlop, river, turn])

  const onPressFilter = (filter: string[]): void => {
    const [filterName] = filter
    const index = sections.findIndex((section) => section.key === filterName)
    if (index !== -1 && flatListRef.current) {
      isScrollTriggeredByFilterClick.current = true
      flatListRef?.current?.scrollToIndex({ animated: true, index })
      setActiveFilter(filterName)
      // Resetting the Scroll Trigger once the scroll is done
      setTimeout(() => {
        isScrollTriggeredByFilterClick.current = false
      }, 500)
    }
  }

  const renderItem = ({ item }): JSX.Element | null => {
    if (item?.key === 'overview') {
      return (
        <HandInfoSummary handInfoDetails={handInfoDetails} tagsDetails={tagsDetails} displayTags={false} shouldShowEvCashoutData={true} />
      )
    } else {
      return item?.data?.usersAction?.length
        ? (
          <DetailItem handData={handInfoDetails} type={item.type} {...item.data} bigBlind={big_blind} />
        )
        : null
    }
  }

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0 && !isScrollTriggeredByFilterClick.current) {
      const activeItem = viewableItems[0].item
      setActiveFilter(activeItem.key)
    }
  }, [])

  const viewabilityConfig = { itemVisiblePercentThreshold: getIsWeb() ? 30 : 60 }
  const viewabilityConfigCallbackPairs = useRef([{ viewabilityConfig, onViewableItemsChanged }])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keyExtractor = useRef((item: any) => item?.key).current

  return (
    <View style={styles.SceneContainer}>
      {!getIsWeb() && (
        <View style={styles.TagsParentContainer}>
          <Tags tagsDetails={tagsDetails} containerStyle={styles.TagsConatainer} />
        </View>
      )}
      <FilterComponent
        filterItems={filters}
        onSelect={onPressFilter}
        activeFilter={activeFilter}
        containerStyle={styles.FilterContainerBox}
        shouldShowGameTypeDropdown={false}
      />
      <FlatList
        ref={flatListRef}
        data={sections}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.FullFlex}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}, arePropsEqual)
