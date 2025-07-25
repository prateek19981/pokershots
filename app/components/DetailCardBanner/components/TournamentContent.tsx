import React from 'react'
import { View, Text } from 'react-native'
import { styles } from '../detail-card-banner.style'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'

export const TournamentContent = ({ title, subtitle, positionTitle, position, onPress, paginationDots }) => (
  <View style={styles.BannerContent}>
    <View style={styles.tournamentTitleContainer}>
      <Text style={styles.tournamentTitle}>{title}</Text>
      <Text style={styles.tournamentSubTitle}>{subtitle}</Text>
    </View>
    <CustomTouchableOpacity style={styles.tournamentPrizeContainer} onPress={onPress}>
      <Text style={styles.tournamentWinLabel}>
        {positionTitle} <Text style={styles.tournamentPrizeText}>{position}</Text>
      </Text>
    </CustomTouchableOpacity>
    {paginationDots}
  </View>
)
