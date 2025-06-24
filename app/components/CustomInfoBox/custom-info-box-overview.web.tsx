import React, { FC } from 'react'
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

  // In InfoBoxItem component, modify the return statement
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
  onPressBanner = () => {},
  isTournament,
  shouldShowInfoIcon = true,
  toolTipContainerStyle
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
      item.showBanner && (
        <DetailCardBanner
          bannerTitle={item?.bannerTitle || item?.bannertitle}
          bannerSubTitle={item?.bannerSubTitle}
          bannerImage={getImage(item?.bannerImage)}
          showCheckoutButtonInBanner={item?.showCheckoutButtonInBanner}
          customBannerContainerHeight={item?.customBannerContainerHeight}
          customBannerContent={item?.customBannerContent}
          onPressBanner={onPressBanner}
          isTournament={isTournament}
        />
      )
    )
  }
  return null
}

// Component to render a column of items
const InfoBoxColumn = ({ columnItems, onPress, onPressBanner, isTournament = false, shouldShowInfoIcon = ture }) => (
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
      />
    ))}
  </View>
)

export const CustomInfoBoxOverview: FC<CustomInfoBoxProps> = (props) => {
  const { infoBoxes, customInfoBoxesContainerStyle, onPress, onBannerPress, isTournament = false, shouldShowInfoIcon = true } = props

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
        />
      ))}
    </View>
  )
}
