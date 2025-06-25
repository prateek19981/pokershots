import React, { FC } from 'react'
import { View, Text, ViewStyle, StyleProp, TextStyle } from 'react-native'
import { IconCard } from '../icon-card'
import { getImage } from '@poker-shots/assets'
import { transformCardMapping, Device } from '@poker-shots/utils'
import { CustomImage, Tooltip } from '@poker-shots/components'
import { webStyles } from './custom-info-box.module.styles'
import { colors } from '@poker-shots/theme'
import { MaterialCommunityIcons as MaterialIcon } from '@expo/vector-icons'
import { KEY_VS_MESSAGE } from './custom-info-box-overview.constants'

export interface InfoBoxItemInterface {
  title: string
  value: string | number | null
  backgroundColor: string
  height?: number
  width?: string | number
  chipContent?: string | number | null
  isTopHand?: boolean
  customInfoBoxContainerStyle?: StyleProp<ViewStyle>
  customInfoBoxTitleStyle?: StyleProp<TextStyle>
  customInfoBoxValueStyle?: StyleProp<TextStyle>
  isDecorator?: boolean
  valueStyling?: any
  toolTipKey?: any
  shouldShowInfoIcon?: boolean
  toolTipContainerStyle?: any
}

interface CustomInfoBoxProps {
  infoBoxes: Array<InfoBoxItemInterface>
  customInfoBoxesContainerStyle?: StyleProp<ViewStyle>
  isTournament: boolean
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
    customInfoBoxTitleStyle = {},
    customInfoBoxValueStyle,
    isTopHand = false,
    isDecorator = false,
    valueStyling,
    toolTipKey,
    shouldShowInfoIcon,
    toolTipContainerStyle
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
    return <View style={webStyles.Cards}>{cards}</View>
  }

  const customStyles = { height, width, backgroundColor }
  return (
    <View style={[webStyles.InfoBox, customStyles, customInfoBoxContainerStyle]}>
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
      <View style={webStyles.Content}>
        {isTopHand ? renderDeck() : <Text style={[webStyles.Value, valueStyling, customInfoBoxValueStyle]}>{value || '-'}</Text>}
        {isDecorator && <CustomImage source={getImage('info_box_decorator')} style={webStyles.InfoBoxDecorator} />}
      </View>
    </View>
  )
}

export const CustomInfoBox: FC<CustomInfoBoxProps> = (props) => {
  const { infoBoxes, customInfoBoxesContainerStyle, isTournament = false, shouldShowInfoIcon = true } = props
  return (
    <View style={[webStyles.InfoBoxes, isTournament && customInfoBoxesContainerStyle]}>
      {isTournament ? (
        <View style={{ width: '100%', gap: 22 }}>
          <View style={{ flexDirection: 'row', width: '100%', gap: 22 }}>
            {infoBoxes?.map(
              (infoBox, index) =>
                index < infoBoxes.length / 2 && (
                  <InfoBoxItem
                    title={infoBox?.title}
                    value={infoBox?.value}
                    chipContent={infoBox?.chipContent}
                    isTopHand={infoBox?.isTopHand}
                    isDecorator={infoBox?.isDecorator}
                    height={infoBox?.height}
                    width={'30%'}
                    backgroundColor={infoBox?.backgroundColor}
                    customInfoBoxContainerStyle={infoBox?.customInfoBoxContainerStyle}
                    customInfoBoxTitleStyle={infoBox?.customInfoBoxTitleStyle}
                    customInfoBoxValueStyle={infoBox?.customInfoBoxValueStyle}
                    toolTipKey={infoBox?.toolTipKey}
                    shouldShowInfoIcon={shouldShowInfoIcon}
                    toolTipContainerStyle={infoBox?.toolTipContainerStyle}
                  />
                )
            )}
          </View>
          <View style={{ flexDirection: 'row', width: '100%', gap: 22 }}>
            {infoBoxes.map(
              (infoBox, index) =>
                index >= infoBoxes.length / 2 && (
                  <InfoBoxItem
                    title={infoBox?.title}
                    value={infoBox?.value}
                    chipContent={infoBox?.chipContent}
                    isTopHand={infoBox?.isTopHand}
                    isDecorator={infoBox?.isDecorator}
                    height={infoBox?.height}
                    width={'30%'}
                    backgroundColor={infoBox?.backgroundColor}
                    customInfoBoxContainerStyle={infoBox?.customInfoBoxContainerStyle}
                    customInfoBoxTitleStyle={infoBox?.customInfoBoxTitleStyle}
                    customInfoBoxValueStyle={infoBox?.customInfoBoxValueStyle}
                    toolTipKey={infoBox?.toolTipKey}
                    shouldShowInfoIcon={shouldShowInfoIcon}
                    toolTipContainerStyle={infoBox?.toolTipContainerStyle}
                  />
                )
            )}
          </View>
        </View>
      ) : (
        infoBoxes.map((infoBox) => (
          <InfoBoxItem
            title={infoBox?.title}
            value={infoBox?.value}
            chipContent={infoBox?.chipContent}
            isTopHand={infoBox?.isTopHand}
            isDecorator={infoBox?.isDecorator}
            height={infoBox?.height}
            width={infoBox?.width}
            backgroundColor={infoBox?.backgroundColor}
            customInfoBoxContainerStyle={infoBox?.customInfoBoxContainerStyle}
            customInfoBoxTitleStyle={infoBox?.customInfoBoxTitleStyle}
            customInfoBoxValueStyle={infoBox?.customInfoBoxValueStyle}
            toolTipKey={infoBox?.toolTipKey}
            shouldShowInfoIcon={shouldShowInfoIcon}
            toolTipContainerStyle={infoBox?.toolTipContainerStyle}
          />
        ))
      )}
    </View>
  )
}
