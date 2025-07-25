// CustomInfoBoxOverview.tsx
import React, { FC, useState, useEffect, useCallback } from 'react'
import { View, ViewStyle, StyleProp } from 'react-native'
import { getTotalBanners } from './custom-info-box-overview.helpers'
import { webStyles } from './custom-info-box.module.styles'
import { InfoBoxColumn } from './components/InfoBoxColumn.web'

interface CustomInfoBoxProps {
  infoBoxes: Array<any>
  customInfoBoxesContainerStyle?: StyleProp<ViewStyle>
  onBannerPress?: (banner: any) => void
  onPress?: () => void
  shouldShowInfoIcon?: boolean
  data?: any
  isTournament?: boolean
}

export const CustomInfoBoxOverview: FC<CustomInfoBoxProps> = ({
  infoBoxes,
  customInfoBoxesContainerStyle,
  onPress,
  onBannerPress,
  isTournament = false,
  shouldShowInfoIcon = true,
  data
}) => {
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0)
  const totalBanners = getTotalBanners(infoBoxes)

  useEffect(() => {
    if (!totalBanners || totalBanners <= 1) return
    const interval = setInterval(() => {
      setCurrentBannerIndex((prevIndex) => (prevIndex + 1) % totalBanners)
    }, 5000)
    return () => clearInterval(interval)
  }, [totalBanners])

  const handlePrevBanner = useCallback(() => {
    if (currentBannerIndex > 0) {
      setCurrentBannerIndex((prev) => prev - 1)
    }
  }, [currentBannerIndex])

  const handleNextBanner = useCallback(() => {
    if (currentBannerIndex < totalBanners - 1) {
      setCurrentBannerIndex((prev) => prev + 1)
    }
  }, [currentBannerIndex, totalBanners])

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
