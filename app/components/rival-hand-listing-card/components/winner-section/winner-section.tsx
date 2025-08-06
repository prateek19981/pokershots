import React from 'react'
import { View, Text } from 'react-native'
import { styles } from './winner-section.styles'
import { CustomTouchableOpacity } from '../../../custom-touchable-opacity'
import { getIsWeb } from '@poker-shots/utils'

// Add this inside the RivalHandsListingCard component, before the return statement
export const WinnerSection = ({ winnerArray, setIsWinnersSheetVisible, handleWinnerData }) => {
  if (!winnerArray || winnerArray.length === 0) return null

  const hasMultipleWinners = winnerArray.length > 1
  const firstWinner = winnerArray[0]
  const moreCount = winnerArray.length - 1
  const isWeb = getIsWeb()

  return (
    <View style={styles.winnerContainer}>
      <View style={styles.winnerContent}>
        {!isWeb && <Text style={styles.winnerLabel}>Winner: </Text>}
        <Text style={styles.winnerUsername}>{firstWinner.player_username}</Text>

        {hasMultipleWinners && (
          <CustomTouchableOpacity
            style={styles.moreButton}
            onPress={() => {
              handleWinnerData(winnerArray)
              return setIsWinnersSheetVisible(true)
            }}
          >
            <Text style={styles.moreButtonText}>+{moreCount} more</Text>
          </CustomTouchableOpacity>
        )}
      </View>
    </View>
  )
}
