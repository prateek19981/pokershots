import React, { ReactElement, useCallback, useMemo } from 'react'
import { Text, TouchableWithoutFeedback, View, StyleProp, TextStyle, ImageStyle, ViewStyle } from 'react-native'
import { makeStyles } from './home-detail-card.style'
import { DetailCardBanner } from '../DetailCardBanner'
import { CustomImageSource } from '../custom-image'
import { CustomInfoBox } from '../CustomInfoBox'
import { InfoBoxItemInterface } from '../CustomInfoBox/custom-info-box'
import { SVGS } from '@poker-shots/assets'
import { createGAEvent, GA_EVENT_NAMES, GA_SCREEN_NAMES } from '../../utils/ga-events'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'
import { getIsPlayerDataEmpty, getIsPlayerDataEmptyForTournament } from '../../screens/pokershot-home/cash-section/cash-section.helpers'
import { EmptyState } from '../empty-state'
import { ICON_STATES } from './home-detail-card.constants'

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
  showBanner?: boolean
  bannerTitle?: string
  bannerSubTitle?: string
  bannerImage?: CustomImageSource
  customStyle?: any
  customWidth?: number
  showHomeDetailsContainer?: boolean
  showCheckoutButtonInBanner?: boolean
  customBannerTitleStyle?: StyleProp<TextStyle>
  customBannerSubTitleStyle?: StyleProp<TextStyle>
  customBannerImageStyle?: StyleProp<ImageStyle>
  customHomeDetailCardStyle?: StyleProp<ViewStyle>
  isWeb?: boolean
  boxContainerStyle?: StyleProp<ViewStyle>
  onPressBanner?: () => void
  isTournament?: boolean
  isLast?: boolean
  shouldShowHeader?: boolean
  handleInfoClick?: any
  shouldShowInfoIcon?: boolean
  data?: object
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
  showBanner = false,
  bannerTitle = '',
  bannerSubTitle = '',
  bannerImage,
  showHomeDetailsContainer = true,
  showCheckoutButtonInBanner = false,
  customBannerTitleStyle,
  customBannerSubTitleStyle,
  customBannerImageStyle,
  customHomeDetailCardStyle,
  isWeb,
  boxContainerStyle,
  onPressBanner,
  isTournament = false,
  isLast,
  shouldShowHeader = false,
  handleInfoClick,
  data = {}
}) => {
  const styles = makeStyles(shadow)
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
          {!!showBanner && (
            <CustomTouchableOpacity onPress={onPressBanner}>
              <DetailCardBanner
                bannerTitle={bannerTitle}
                bannerSubTitle={bannerSubTitle}
                bannerImage={bannerImage}
                showCheckoutButtonInBanner={showCheckoutButtonInBanner}
                customBannerTitleStyle={customBannerTitleStyle}
                customBannerSubTitleStyle={customBannerSubTitleStyle}
                customBannerImageStyle={customBannerImageStyle}
                onPressBanner={onPressBanner}
              />
            </CustomTouchableOpacity>
          )}
        </>
      )}
    </View>
  )
}
