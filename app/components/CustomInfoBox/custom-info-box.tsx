import React, { FC, useMemo } from 'react'
import { View, Text, ViewStyle, StyleProp, TextStyle } from 'react-native'
import { IconCard } from '../icon-card'
import { getImage } from '@poker-shots/assets'
import { MaterialCommunityIcons as MaterialIcon } from '@expo/vector-icons'
import { transformCardMapping, Device } from '@poker-shots/utils'
import { styles } from './custom-info-box.styles'
import { CustomImage, CustomTouchableOpacity } from '@poker-shots/components'
import { colors } from '@poker-shots/theme'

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
  boxContainerStyle?: StyleProp<TextStyle>
  toolTipContainerStyle?
  any
}

interface CustomInfoBoxProps {
  infoBoxes: Array<InfoBoxItemInterface>
  customInfoBoxesContainerStyle?: StyleProp<ViewStyle>
  boxContainerStyle?: StyleProp<ViewStyle>
  shouldShowHeader?: boolean
  handleInfoClick?: any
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
    boxContainerStyle,
    toolTipContainerStyle
  } = props

  const cards: Array<any> = []
  const overlap = true

  const renderDeck = () => {
    if (!Array.isArray(value)) {
      return <Text style={[styles.Value, valueStyling, customInfoBoxValueStyle]}>{'-'}</Text>
    }
    const renderCards: any = transformCardMapping(value)
    const marginRight = overlap ? 0 : 3
    for (let i = 0; i < renderCards.length; i++) {
      const left = overlap ? -2 * i : 0
      cards.push(
        <IconCard deckType={'classic'} key={`key${i}`} cardType={renderCards[i]} style={[styles.CardIcon, { marginRight, left }]} />
      )
    }
    return <View style={styles.Cards}>{cards}</View>
  }

  const customStyles = { height, width, backgroundColor }
  return (
    <View style={[styles.InfoBox, customStyles, customInfoBoxContainerStyle, boxContainerStyle]}>
      <View style={styles.Content}>
        <Text style={[styles.InfoBoxTitle, customInfoBoxTitleStyle]}>{title}</Text>
        {!!chipContent && (
          <View style={styles.Chip}>
            <Text style={styles.ChipText}>{chipContent}</Text>
          </View>
        )}
      </View>
      <View style={styles.Content}>
        {isTopHand ? renderDeck() : <Text style={[styles.Value, valueStyling, customInfoBoxValueStyle]}>{value || '-'}</Text>}
        {isDecorator && <CustomImage source={getImage('info_box_decorator')} style={styles.InfoBoxDecorator} />}
      </View>
    </View>
  )
}

export const CustomInfoBox: FC<CustomInfoBoxProps> = (props) => {
  const {
    infoBoxes,
    customInfoBoxesContainerStyle = {},
    boxContainerStyle = {},
    shouldShowHeader = false,
    handleInfoClick,
    toolTipContainerStyle
  } = props

  const infoBoxesRows = useMemo(
    () =>
      infoBoxes.reduce((result: Array<InfoBoxItemInterface[]>, item, index) => {
        if (index % 2 === 0) {
          // Add a new row for every pair of items
          result.push(infoBoxes.slice(index, index + 2))
        }
        return result
      }, []),
    [infoBoxes]
  )

  return (
    <View>
      {shouldShowHeader && (
        <View style={styles.row}>
          <Text style={styles.title}>{'Summary'}</Text>
          <CustomTouchableOpacity onPress={handleInfoClick}>
            <MaterialIcon name="information-outline" size={16} color={colors.palette.grey909} />
          </CustomTouchableOpacity>
        </View>
      )}
      <View style={[styles.InfoBoxes, customInfoBoxesContainerStyle]}>
        {infoBoxesRows?.map((row, rowIndex) => (
          <View key={`row-${rowIndex}`} style={styles.InfoBoxesContainer}>
            {row.map((infoBox, index) => (
              <InfoBoxItem
                key={`infoBox-${rowIndex}-${index}`}
                title={infoBox?.title}
                value={infoBox?.value}
                chipContent={infoBox?.chipContent}
                isTopHand={infoBox?.isTopHand}
                // isDecorator={infoBox?.isDecorator}
                height={infoBox?.height}
                width={infoBox?.width}
                backgroundColor={infoBox?.backgroundColor}
                customInfoBoxContainerStyle={infoBox?.customInfoBoxContainerStyle}
                customInfoBoxTitleStyle={infoBox?.customInfoBoxTitleStyle}
                customInfoBoxValueStyle={infoBox?.customInfoBoxValueStyle}
                boxContainerStyle={boxContainerStyle}
                toolTipContainerStyle={toolTipContainerStyle}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  )
}
