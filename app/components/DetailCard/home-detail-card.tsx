import React, { ReactElement, useCallback, useMemo, useState, useRef, useEffect } from 'react'
import { Text, TouchableWithoutFeedback, View, StyleProp, TextStyle, ImageStyle, ViewStyle, ScrollView } from 'react-native'
import { makeStyles } from './home-detail-card.style'
import { DetailCardBanner } from '../DetailCardBanner'
import { CustomImageSource } from '../custom-image'
import { CustomInfoBox } from '../CustomInfoBox'
import { InfoBoxItemInterface } from '../CustomInfoBox/custom-info-box'
import { getImage, SVGS } from '@poker-shots/assets'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { getIsPlayerDataEmpty, getIsPlayerDataEmptyForTournament } from '../../screens/pokershot-home/cash-section/cash-section.helpers'
import { EmptyState } from '../empty-state'
import { ICON_STATES } from './home-detail-card.constants'
import { BANNER_DATA_CASH_GAMES, BANNER_DATA_TOURNAMENTS } from '../../screens/pokershot-home/cash-section/cash-section.constants'
import { Device } from '@poker-shots/utils'

interface IHomeDetailCardProps {
  period?: string
  timePlayed?: {
    days: number
    hours: number
    minutes: number
  }
  infoBoxes: InfoBoxItemInterface[]
  onPress?: () => void
  showTimePlayed?: boolean
  shadow?: boolean
  customStyle?: any
  customWidth?: number
  showHomeDetailsContainer?: boolean
  showCheckoutButtonInBanner?: boolean
  customHomeDetailCardStyle?: StyleProp<ViewStyle>
  isWeb?: boolean
  boxContainerStyle?: StyleProp<ViewStyle>
  onPressBanner?: any
  isTournament?: boolean
  isLast?: boolean
  shouldShowHeader?: boolean
  handleInfoClick?: any
  shouldShowInfoIcon?: boolean
  data?: object
  visibleBanners?: any[]
  bannerData?: any[]
}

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

  // Auto-scroll banners every 1 second
  useEffect(() => {
    if (!visibleBanners || visibleBanners.length <= 1) return
    const interval = setInterval(() => {
      setCurrentBannerIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % visibleBanners.length
        // Scroll to the next banner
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
    return (
      <View style={styles.TimePlayedContainer}>
        {components.length ? (
          components.map((component, index) => <View key={index}>{component}</View>)
        ) : (
          <>
            <Text style={styles.TimePlayed}>0</Text>
            <Text style={styles.TimePlayedSufix}>m</Text>
          </>
        )}
      </View>
    )
  }, [timePlayed])

  const handlePress = () => {
    if (onPress) {
      onPress()
      createGAEvent(GA_EVENT_NAMES.CARD_CLICKED, {
        sessionName: isLast ? 'LAST_WEEK' : 'CURRENT_WEEK',
        screenName: isTournament ? GA_SCREEN_NAMES.TOURNAMENTS : GA_SCREEN_NAMES.CASH_GAME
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
                toolTipContainerStyle={{ width: 220, maxHeight: 147 }}
              />
            </View>
          </TouchableWithoutFeedback>
          {visibleBanners?.length > 0 && (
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
              {visibleBanners.map((banner, index) => (
                <View key={index} style={[styles.bannerItem, { width: Device.screenWidth - 64 }]}>
                  <DetailCardBanner
                    bannerTitle={BANNER_DATA_CASH_GAMES[banner]?.title}
                    bannerImage={
                      isTournament ? getImage(BANNER_DATA_TOURNAMENTS[banner]?.image) : getImage(BANNER_DATA_CASH_GAMES[banner]?.image)
                    }
                    tournamentTitle={BANNER_DATA_TOURNAMENTS[banner]?.title}
                    tournamentSubTitle={data?.bannerData?.[banner]?.tournament_name || ''}
                    position={
                      banner !== 'best_ranked_tournament' ? data?.bannerData?.[banner]?.amount_won : data?.bannerData?.[banner]?.rank
                    }
                    showCheckoutButtonInBanner={showCheckoutButtonInBanner}
                    customBannerImageStyle={banner === 'top_hand' || isTournament ? styles.topHand : ''}
                    onPressBanner={() => onPressBanner(banner)}
                    currentIndex={currentBannerIndex}
                    totalBanners={visibleBanners.length}
                    onPaginationDotPress={handlePaginationDotPress}
                    isTournament={isTournament}
                    currentBannerPostionTitle={banner === 'best_ranked_tournament' ? 'Rank:' : 'Win:'}
                  />
                </View>
              ))}
            </ScrollView>
          )}
        </>
      )}
    </View>
  )
}
