import React from 'react'
import { Text, TouchableWithoutFeedback, View, StyleProp, TextStyle, ImageStyle } from 'react-native'
import { styles } from './home-detail-card.style'
import { DetailCardBanner } from '../DetailCardBanner'
import { CustomImageSource } from '../custom-image'
import { colors } from '@poker-shots/theme'
import Icon from '@expo/vector-icons/EvilIcons'
import { CustomInfoBox, InfoBoxItemInterface } from '../CustomInfoBox'

interface IHomeDetailCardProps {
  period?: string
  timePlayed?: string
  infoBoxes: InfoBoxItemInterface[]
  onPress?: () => void
  showTimePlayed?: boolean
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
}

export const HomeDetailCard: React.FC<IHomeDetailCardProps> = ({
  timePlayed = '2232 Minutes',
  infoBoxes,
  onPress,
  showTimePlayed = true,
  showBanner = false,
  bannerTitle = '',
  bannerSubTitle = '',
  bannerImage,
  showHomeDetailsContainer = true,
  showCheckoutButtonInBanner = false,
  customBannerTitleStyle,
  customBannerSubTitleStyle,
  customBannerImageStyle
}) => {
  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <View style={[styles.detailsContainer, !showHomeDetailsContainer && styles.containerWithoutStyles]}>
        {showTimePlayed && (
          <>
            <View style={styles.detailCardHeader}>
              <Text>Time Played</Text>
              <Icon name={'chevron-right'} size={20} color={colors.palette.black} />
            </View>
            <View>
              <Text style={styles.heading}>{timePlayed}</Text>
            </View>
          </>
        )}
        <CustomInfoBox infoBoxes={infoBoxes} customInfoBoxesContainerStyle={styles.ChildBox} />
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
