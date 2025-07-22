import React, { FC, useState, useEffect } from 'react'
import { View, Text, ViewStyle, StyleProp, TextStyle } from 'react-native'
import { IconCard } from '../icon-card'
import { getImage, SVGS } from '@poker-shots/assets'
import { transformCardMapping, Device } from '@poker-shots/utils'
import { MaterialCommunityIcons as MaterialIcon } from '@expo/vector-icons'
import { CustomImage, CustomTouchableOpacity } from '@poker-shots/components'
import { webStyles } from './custom-info-box.module.styles'
import { Tooltip } from '../tooltip'
import { DetailCardBanner } from '../DetailCardBanner/detail-card-banner'
import { colors } from '@poker-shots/theme'
import { KEY_VS_MESSAGE } from './custom-info-box-overview.constants'
import { BANNER_DATA_CASH_GAMES, BANNER_DATA_TOURNAMENTS } from '../../screens/pokershot-home/cash-section/cash-section.constants'

export interface InfoBoxItemInterface {
  title: string
  value: string | number | null
  backgroundColor: string
  height?: number
  width?: number
  chipContent?: string | number | null
  isTopHand?: boolean
  customInfoBoxContainerStyle?: StyleProp<ViewStyle>
  customInfoBoxTitleStyle?: StyleProp<TextStyle>
  customInfoBoxValueStyle?: StyleProp<TextStyle>
  isDecorator?: boolean
  valueStyling?: any
  type?: string
  shouldShowInfoIcon?: boolean
  toolTipKey?: string
  isTournament?: boolean
  toolTipContainerStyle?: any
}

interface CustomInfoBoxProps {
  infoBoxes: Array<any>
  customInfoBoxesContainerStyle?: StyleProp<ViewStyle>
  onBannerPress?: any
  shouldShowInfoIcon?: boolean
  data?: any
  toolTipContainerStyle?: any
}

const InfoBoxItem = (props: InfoBoxItemInterface) => {
  const {
    title,
    value,
    chipContent = '',
    height = 100,
    width = (Device.screenWidth - 80) / 2,
    backgroundColor,
    customInfoBoxContainerStyle,
    customInfoBoxTitleStyle,
    customInfoBoxValueStyle,
    isTopHand = false,
    isDecorator = false,
    valueStyling,
    onPress = () => {},
    decoratorStyle = {},
    isDecorator2 = false,
    toolTipKey = '',
    isTournament,
    toolTipContainerStyle,
    shouldShowInfoIcon = true
  } = props

  const cards: Array<any> = []
  const overlap = true

  const renderDeck = () => {
    if (!Array.isArray(value)) {
      return <Text style={[webStyles.Value, valueStyling, customInfoBoxValueStyle]}>{'-'}</Text>
    }
    const renderCards: any = transformCardMapping(value)
    const marginRight = overlap ? 0 : 3
    for (let i = 0; i < renderCards.length; i++) {
      const left = overlap ? -2 * i : 0
      cards.push(
        <IconCard deckType={'classic'} key={`key${i}`} cardType={renderCards[i]} style={[webStyles.CardIcon, { marginRight, left }]} />
      )
    }
    return <View style={[webStyles.Cards, { alignSelf: 'flex-end' }]}>{cards}</View>
  }

  const customStyles = { height, width, backgroundColor }

  return (
    <CustomTouchableOpacity style={[webStyles.InfoBoxOverview, customStyles, customInfoBoxContainerStyle]} id="three" onPress={onPress}>
      <View style={webStyles.Content}>
        <View style={webStyles.InnerContainer}>
          <Text style={[webStyles.InfoBoxTitle, customInfoBoxTitleStyle]}>{title}</Text>
          {shouldShowInfoIcon && (
            <Tooltip
              skipAndroidStatusBar={true}
              pointerColor={colors.palette.white}
              containerStyle={[webStyles.InfoView, toolTipContainerStyle]}
              backgroundColor={colors.palette.white}
              closeOnlyOnBackdropPress={true}
              withPointer
              overlayColor={colors.palette.transparent}
              popover={<Text style={webStyles.InfoText}>{KEY_VS_MESSAGE[toolTipKey]}</Text>}
              direction={'down'}
            >
              <MaterialIcon name="information-outline" size={16} color={colors.palette.grey909} />
            </Tooltip>
          )}
        </View>
        {!!chipContent && (
          <View style={webStyles.Chip}>
            <Text style={webStyles.ChipText}>{chipContent}</Text>
          </View>
        )}
      </View>
      <View style={[webStyles.Content, { flex: 1 }]}>
        {isTopHand ? renderDeck() : <Text style={[webStyles.Value, valueStyling, customInfoBoxValueStyle]}>{value || '-'}</Text>}
        {isDecorator && <CustomImage source={getImage('info_box_decorator')} style={[webStyles.InfoBoxDecorator, decoratorStyle]} />}
        {isDecorator2 && (
          <View style={webStyles.svg}>
            <SVGS.SessionsPlayed />
          </View>
        )}
      </View>
    </CustomTouchableOpacity>
  )
}

// Component to render a specific item based on its type
const RenderItem = ({
  item,
  onPress = () => {},
  onPressBanner,
  isTournament,
  shouldShowInfoIcon = true,
  toolTipContainerStyle,
  currentBannerIndex,
  handlePrevBanner,
  handleNextBanner,
  data
}) => {
  if (item.type === 'info-box') {
    return (
      <InfoBoxItem
        title={item?.title}
        value={item?.value}
        chipContent={item?.chipContent}
        isTopHand={item?.isTopHand}
        isDecorator={item?.isDecorator}
        height={item?.height}
        width={item?.width}
        backgroundColor={item?.backgroundColor}
        customInfoBoxContainerStyle={item?.customInfoBoxContainerStyle}
        customInfoBoxTitleStyle={item?.customInfoBoxTitleStyle}
        customInfoBoxValueStyle={item?.customInfoBoxValueStyle}
        decoratorStyle={item?.decoratorStyle}
        onPress={onPress}
        isDecorator2={item?.isDecorator2}
        toolTipKey={item?.toolTipKey}
        isTournament={isTournament}
        shouldShowInfoIcon={shouldShowInfoIcon}
        toolTipContainerStyle={toolTipContainerStyle}
      />
    )
  } else if (item.type === 'banner') {
    return (
      <>
        {item?.visibleBanners?.length > 0 && (
          <DetailCardBanner
            bannerTitle={
              isTournament
                ? BANNER_DATA_TOURNAMENTS[item?.visibleBanners[currentBannerIndex]]?.title
                : BANNER_DATA_CASH_GAMES[item?.visibleBanners[currentBannerIndex]]?.title
            }
            bannerImage={getImage(
              isTournament
                ? BANNER_DATA_TOURNAMENTS[item?.visibleBanners[currentBannerIndex]]?.image
                : BANNER_DATA_CASH_GAMES[item?.visibleBanners[currentBannerIndex]]?.image
            )}
            onPressBanner={() => onPressBanner(item?.visibleBanners[currentBannerIndex])}
            customBannerImageStyle={item?.visibleBanners[currentBannerIndex] === 'top_hand' ? { width: 82, height: 82 } : ''}
            currentIndex={currentBannerIndex}
            totalBanners={item?.visibleBanners.length}
            onPrevBanner={handlePrevBanner}
            onNextBanner={handleNextBanner}
            customBannerContainerHeight={item?.customBannerContainerHeight}
            tournamentSubTitle={data?.bannerData?.[item?.visibleBanners[currentBannerIndex]]?.tournament_name || ''}
            position={
              item?.visibleBanners[currentBannerIndex] !== 'best_ranked_tournament'
                ? data?.bannerData?.[item?.visibleBanners[currentBannerIndex]]?.amount_won
                : data?.bannerData?.[item?.visibleBanners[currentBannerIndex]]?.rank
            }
            currentBannerPostionTitle={item?.visibleBanners[currentBannerIndex] === 'best_ranked_tournament' ? 'Rank:' : 'Win:'}
            isTournament={isTournament}
          />
        )}
      </>
    )
  }
  return null
}

// Component to render a column of items
const InfoBoxColumn = ({
  columnItems,
  onPress,
  onPressBanner,
  isTournament = false,
  shouldShowInfoIcon = true,
  currentBannerIndex,
  handlePrevBanner,
  handleNextBanner,
  data
}) => (
  <View style={webStyles.InfoBoxColumn} id="one">
    {columnItems.map((item, index) => (
      <RenderItem
        key={`item-${index}`}
        item={item}
        onPress={onPress}
        onPressBanner={onPressBanner}
        isTournament={isTournament}
        shouldShowInfoIcon={shouldShowInfoIcon}
        toolTipContainerStyle={item?.toolTipContainerStyle}
        currentBannerIndex={currentBannerIndex}
        handlePrevBanner={handlePrevBanner}
        handleNextBanner={handleNextBanner}
        data={data}
      />
    ))}
  </View>
)

export const CustomInfoBoxOverview: FC<CustomInfoBoxProps> = (props) => {
  const { infoBoxes, customInfoBoxesContainerStyle, onPress, onBannerPress, isTournament = false, shouldShowInfoIcon = true, data } = props
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)

  // Get total banners from the first banner item found
  const getTotalBanners = () => {
    for (const column of infoBoxes) {
      for (const item of column) {
        if (item.type === 'banner' && item.visibleBanners) {
          return item.visibleBanners.length
        }
      }
    }
    return 0
  }

  const totalBanners = getTotalBanners()

  // Auto-scroll banners every 1 second
  useEffect(() => {
    if (!totalBanners || totalBanners <= 1) return
    const interval = setInterval(() => {
      setCurrentBannerIndex((prevIndex) => (prevIndex + 1) % totalBanners)
    }, 5000)
    return () => clearInterval(interval)
  }, [totalBanners])

  const handlePrevBanner = () => {
    if (currentBannerIndex > 0) {
      setCurrentBannerIndex(currentBannerIndex - 1)
    }
  }

  const handleNextBanner = () => {
    if (currentBannerIndex < totalBanners - 1) {
      setCurrentBannerIndex(currentBannerIndex + 1)
    }
  }

  return (
    <View style={[webStyles.infoBoxesOverview, customInfoBoxesContainerStyle]} id="info-boxes-container">
      {infoBoxes.map((column, colIndex) => (
        <InfoBoxColumn
          key={`column-${colIndex}`}
          columnItems={column}
          onPress={onPress}
          onPressBanner={onBannerPress}
          isTournament={isTournament}
          shouldShowInfoIcon={shouldShowInfoIcon}
          currentBannerIndex={currentBannerIndex}
          handlePrevBanner={handlePrevBanner}
          handleNextBanner={handleNextBanner}
          data={data}
        />
      ))}
    </View>
  )
}
