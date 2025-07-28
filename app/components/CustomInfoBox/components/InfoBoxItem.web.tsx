import React from 'react'
import { View, Text, ViewStyle, StyleProp, TextStyle } from 'react-native'
import { MaterialCommunityIcons as MaterialIcon } from '@expo/vector-icons'
import { CustomImage, CustomTouchableOpacity } from '@poker-shots/components'
import { IconCard } from '../../icon-card'
import { transformCardMapping, Device } from '@poker-shots/utils'
import { SVGS, getImage } from '@poker-shots/assets'
import { colors } from '@poker-shots/theme'
import { Tooltip } from '../../tooltip'
import { webStyles } from '../custom-info-box.module.styles'
import { KEY_VS_MESSAGE } from '../custom-info-box-overview.constants'

export interface InfoBoxItemInterface {
  title: string
  value: string | number | null
  backgroundColor: string
  height?: number
  width?: number
  chipContent?: string | number | null
  isTopHand?: boolean
  isDecorator?: boolean
  isDecorator2?: boolean
  customInfoBoxContainerStyle?: StyleProp<ViewStyle>
  customInfoBoxTitleStyle?: StyleProp<TextStyle>
  customInfoBoxValueStyle?: StyleProp<TextStyle>
  valueStyling?: any
  onPress?: () => void
  decoratorStyle?: StyleProp<ViewStyle>
  shouldShowInfoIcon?: boolean
  toolTipKey?: string
  toolTipContainerStyle?: any
  isTournament?: boolean
}

const renderDeck = (value: any, valueStyling: any, customInfoBoxValueStyle: StyleProp<TextStyle>) => {
  if (!Array.isArray(value)) {
    return <Text style={[webStyles.Value, valueStyling, customInfoBoxValueStyle]}>{'-'}</Text>
  }

  const renderCards = transformCardMapping(value)
  const cards = renderCards.map((cardType: string, i: number) => {
    const left = -2 * i
    return <IconCard key={`key-${i}`} deckType="classic" cardType={cardType} style={[webStyles.CardIcon, { left }]} />
  })

  return <View style={[webStyles.Cards, { alignSelf: 'flex-end' }]}>{cards}</View>
}

export const InfoBoxItem: React.FC<InfoBoxItemInterface> = ({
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
  isDecorator2 = false,
  valueStyling,
  onPress = () => {},
  decoratorStyle = {},
  toolTipKey = '',
  toolTipContainerStyle,
  shouldShowInfoIcon = true
}) => {
  const customStyles = { height, width, backgroundColor }

  return (
    <CustomTouchableOpacity style={[webStyles.InfoBoxOverview, customStyles, customInfoBoxContainerStyle]} id="three" onPress={onPress}>
      {/* Title and Tooltip */}
      <View style={webStyles.Content}>
        <View style={webStyles.InnerContainer}>
          <Text style={[webStyles.InfoBoxTitle, customInfoBoxTitleStyle]}>{title}</Text>
          {shouldShowInfoIcon && toolTipKey && (
            <Tooltip
              skipAndroidStatusBar
              pointerColor={colors.palette.white}
              containerStyle={[webStyles.InfoView, toolTipContainerStyle]}
              backgroundColor={colors.palette.white}
              closeOnlyOnBackdropPress
              withPointer
              overlayColor={colors.palette.transparent}
              popover={<Text style={webStyles.InfoText}>{KEY_VS_MESSAGE[toolTipKey]}</Text>}
              direction="down"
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

      {/* Value / Deck */}
      <View style={[webStyles.Content, { flex: 1 }]}>
        {isTopHand ? (
          renderDeck(value, valueStyling, customInfoBoxValueStyle)
        ) : (
          <Text style={[webStyles.Value, valueStyling, customInfoBoxValueStyle]}>{value || '-'}</Text>
        )}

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
