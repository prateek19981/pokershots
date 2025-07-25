import React from 'react'
import { View } from 'react-native'
import { RenderItem } from './RenderItem.web'
import { webStyles } from '../custom-info-box.module.styles'

export const InfoBoxColumn = ({
  columnItems,
  onPress,
  onPressBanner,
  isTournament,
  shouldShowInfoIcon,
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
