import React, { ReactElement, useCallback, useMemo, useState, useRef, useEffect } from 'react'
import { Text, TouchableWithoutFeedback, View, ScrollView } from 'react-native'
import { makeStyles } from './home-detail-card.style'
import { DetailCardBanner } from '../DetailCardBanner'
import { CustomInfoBox } from '../CustomInfoBox'
import { getImage, SVGS } from '@poker-shots/assets'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { getIsPlayerDataEmpty, getIsPlayerDataEmptyForTournament } from '../../screens/pokershot-home/cash-section/cash-section.helpers'
import { EmptyState } from '../empty-state'
import { BANNER_TYPES, ICON_STATES, SESSIONS } from './home-detail-card.constants'
import { BANNER_DATA_CASH_GAMES, BANNER_DATA_TOURNAMENTS } from '../../screens/pokershot-home/cash-section/cash-section.constants'
import { Device } from '@poker-shots/utils'
import { IHomeDetailCardProps } from './home-detail-card.prop'
import { getBannerImage, getCurrentBannerPostionTitle, getPosition } from './home-detail-card.helpers'

export const HomeDetailCard: React.FC<IHomeDetailCardProps> = ({
  timePlayed = {
    hours: 0,
    minutes: 0,
    days: 0
  },
  infoBoxes,
  onPress,
  showTimePlayed = true,
  shadow = true,
  showHomeDetailsContainer = true,
  showCheckoutButtonInBanner = false,
  customHomeDetailCardStyle,
  isWeb,
  boxContainerStyle,
  onPressBanner,
  isTournament = false,
  isLast,
  shouldShowHeader = false,
  handleInfoClick,
  data = {},
  visibleBanners = []
}) => {
  const styles = makeStyles(shadow)
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)
  const scrollViewRef = useRef<ScrollView>(null)

  useEffect(() => {
    if (!visibleBanners || visibleBanners.length <= 1) return
    const interval = setInterval(() => {
      setCurrentBannerIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % visibleBanners.length
        const bannerWidth = Device.screenWidth - 64
        scrollViewRef.current?.scrollTo({ x: nextIndex * bannerWidth, animated: true })
        return nextIndex
      })
    }, 5000)
    return () => clearInterval(interval)
  }, [visibleBanners])

  const TimePlayedComponent = useMemo(() => {
    const components: ReactElement[] = []
    if (timePlayed.days) {
      components.push(<Text style={styles.TimePlayed}> {timePlayed.days}</Text>)
      components.push(<Text style={styles.TimePlayedSufix}>d</Text>)
    }
    if (timePlayed.hours) {
      components.push(<Text style={styles.TimePlayed}> {timePlayed.hours}</Text>)
      components.push(<Text style={styles.TimePlayedSufix}>h</Text>)
    }
    if (timePlayed.minutes) {
      components.push(<Text style={styles.TimePlayed}> {timePlayed.minutes}</Text>)
      components.push(<Text style={styles.TimePlayedSufix}>m</Text>)
    }

    const isComponentsAvailable = components.length

    const renderEmptyTimeComponent = () => (
      <View>
        <Text style={styles.TimePlayed}>0</Text>
        <Text style={styles.TimePlayedSufix}>m</Text>
      </View>
    )

    return (
      <View style={styles.TimePlayedContainer}>
        {isComponentsAvailable ? components.map((component, index) => <View key={index}>{component}</View>) : renderEmptyTimeComponent()}
      </View>
    )
  }, [timePlayed])

  const handlePress = () => {
    if (onPress) {
      const sessionName = isLast ? SESSIONS.LAST_WEEK : SESSIONS.CURRENT_WEEK
      const screenName = isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME
      onPress()
      createGAEvent(GA_EVENT_NAMES.CARD_CLICKED, {
        sessionName,
        screenName
      })
    }
  }

  const handleBannerScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x
    const bannerWidth = Device.screenWidth - 64
    const currentIndex = Math.round(scrollPosition / bannerWidth)
    setCurrentBannerIndex(currentIndex)
  }

  const handlePaginationDotPress = (index: number) => {
    const bannerWidth = Device.screenWidth - 64
    scrollViewRef.current?.scrollTo({
      x: index * bannerWidth,
      animated: true
    })
    setCurrentBannerIndex(index)
  }

  if (isWeb) {
    return <CustomInfoBox infoBoxes={infoBoxes} />
  }

  const isDataEmpty = useCallback(
    () => (isTournament ? getIsPlayerDataEmptyForTournament(data) : getIsPlayerDataEmpty(data)),
    [data, isTournament]
  )

  const emptyStateIcon = !isTournament ? ICON_STATES.CASH_EMPTY : ICON_STATES.TOURNAMENT_EMPTY
  const isVisibleBanerAvailable = visibleBanners?.length > 0
  return (
    <View style={[styles.detailsContainer, !showHomeDetailsContainer && styles.containerWithoutStyles, customHomeDetailCardStyle]}>
      {isDataEmpty() ? (
        <EmptyState
          message="No Activity found for the selected dates"
          subMessage="Try adjusting the date range to explore your stats"
          emptyStateIcon={emptyStateIcon}
        />
      ) : (
        <>
          <TouchableWithoutFeedback onPress={handlePress}>
            <View>
              {showTimePlayed && (
                <>
                  <View style={styles.detailCardHeader}>
                    <Text style={styles.detailCardHeaderTitle}>Time Played</Text>
                    <SVGS.HeaderBackIcon height={20} width={20} style={styles.backIcon} />
                  </View>
                  <View style={styles.detailCardHeader}>{TimePlayedComponent}</View>
                </>
              )}
              <CustomInfoBox
                infoBoxes={infoBoxes}
                boxContainerStyle={boxContainerStyle}
                shouldShowHeader={shouldShowHeader}
                handleInfoClick={handleInfoClick}
                toolTipContainerStyle={styles.toolTipContainerStyle}
              />
            </View>
          </TouchableWithoutFeedback>
          {isVisibleBanerAvailable && (
            <ScrollView
              ref={scrollViewRef}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.bannerScrollContainer}
              style={styles.bannerScrollView}
              pagingEnabled={true}
              onMomentumScrollEnd={handleBannerScroll}
              scrollEventThrottle={16}
            >
              {visibleBanners.map((banner, index) => {
                const bannerDataCashGames = BANNER_DATA_CASH_GAMES?.[banner]
                const bannerDataTournaments = BANNER_DATA_TOURNAMENTS?.[banner]
                const { title: bannerTitleCashGames, image: imageCashGames = '' } = bannerDataCashGames || {}
                const { image: imageTournament, title: bannerTitleTournament } = bannerDataTournaments || {}
                const bannerImage = getBannerImage(isTournament, imageTournament, imageCashGames)
                const isCurrentBannerTopHand = banner === BANNER_TYPES.TOP_HAND || isTournament
                const isCurrentBannerSplash = banner === BANNER_TYPES.MEGA_SPLASH
                const currentBannerPostionTitle = getCurrentBannerPostionTitle(banner)
                const tournamentSubTitle = data?.bannerData?.[banner]?.tournament_name || ''
                const position = getPosition(banner, data)

                const handleBannerPress = () => {
                  onPressBanner(banner)
                }

                return (
                  <View key={index} style={styles.bannerItem}>
                    <DetailCardBanner
                      bannerTitle={bannerTitleCashGames}
                      bannerImage={bannerImage}
                      tournamentTitle={bannerTitleTournament}
                      tournamentSubTitle={tournamentSubTitle}
                      position={position}
                      showCheckoutButtonInBanner={showCheckoutButtonInBanner}
                      customBannerImageStyle={isCurrentBannerTopHand ? styles.topHand : isCurrentBannerSplash ? styles.megaSplash : ''}
                      onPressBanner={handleBannerPress}
                      currentIndex={currentBannerIndex}
                      totalBanners={visibleBanners.length}
                      onPaginationDotPress={handlePaginationDotPress}
                      isTournament={isTournament}
                      currentBannerPostionTitle={currentBannerPostionTitle}
                    />
                  </View>
                )
              })}
            </ScrollView>
          )}
        </>
      )}
    </View>
  )
}
