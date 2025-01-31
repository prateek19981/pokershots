import React, { ReactElement, useMemo } from 'react'
import { Text, TouchableWithoutFeedback, View, StyleProp, TextStyle, ImageStyle, ViewStyle } from 'react-native'
import { makeStyles } from './home-detail-card.style'
import { DetailCardBanner } from '../DetailCardBanner'
import { CustomImageSource } from '../custom-image'
import { colors } from '@poker-shots/theme'
import Icon from '@expo/vector-icons/EvilIcons'
import { CustomInfoBox, InfoBoxItemInterface } from '../CustomInfoBox'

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
  customHomeDetailCardStyle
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
        {components.map((component, index) => (
          <View key={index}>{component}</View>
        ))}
      </View>
    )
  }, [timePlayed])
  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <View style={[styles.detailsContainer, !showHomeDetailsContainer && styles.containerWithoutStyles, customHomeDetailCardStyle]}>
        {showTimePlayed && (
          <>
            <View style={styles.detailCardHeader}>
              <Text style={styles.detailCardHeaderTitle}>Time Played</Text>
              <Icon name={'chevron-right'} size={20} color={colors.palette.black} />
            </View>
            <View style={styles.detailCardHeader}>{TimePlayedComponent}</View>
          </>
        )}
        <CustomInfoBox infoBoxes={infoBoxes} />
        {!!showBanner && (
          <DetailCardBanner
            bannerTitle={bannerTitle}
            bannerSubTitle={bannerSubTitle}
            bannerImage={bannerImage}
            showCheckoutButtonInBanner={showCheckoutButtonInBanner}
            customBannerTitleStyle={customBannerTitleStyle}
            customBannerSubTitleStyle={customBannerSubTitleStyle}
            customBannerImageStyle={customBannerImageStyle}
          />
        )}
      </View>
    </TouchableWithoutFeedback>
  )
}
