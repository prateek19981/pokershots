/* eslint-disable react-native/no-raw-text */
import React, { memo, JSX, useRef } from 'react'
import {View} from 'react-native'
import Animated from 'react-native-reanimated'
import { styles } from './career-layout.styles'
import { CareerDataProps, TournamentData } from '@poker-shots/utils'
import { SkillCard } from '../skill-card/skill-card'
import { CustomFlashList, CustomImage, CustomFastText } from '@poker-shots/components'
import { TournamentScore } from '../tournament-score'
import { topScoreYellow, noLeaderboards, historyYellow } from '../../assets/images/career-header'

export const ITEM_HEIGHT = 200

interface CareerLayoutProps {
  data: CareerDataProps
}

const CareerLayoutComponent = (props: CareerLayoutProps): JSX.Element => {
  const {data} = props
  const renderItem = useRef(({item}: {item: TournamentData}) => (
    <TournamentScore
      rank={item.rank}
      tournamentName={item.tournament_name}
      prizeCoinTypeId={item.prize_coin_type_id}
      prize={item.prize}
      date={item.date} />
  )).current

  return (
    <Animated.View style={styles.Container}>
      <SkillCard
        selfData={data[0]}
        otherData={data[1]}

      />
      <View style={styles.ScoreContainer}>
        <View style={styles.ScoreTitleContainer}>
          <CustomImage source={topScoreYellow} style={styles.ImageIcon} resizeMode='contain' />
          <CustomFastText style={styles.ScoreTitle}>
            Top Scores
            <CustomFastText style={[styles.ScoreTitle, styles.ScoreSubText]}>{' (Lifetime)'}</CustomFastText>
          </CustomFastText>
        </View>
        <CustomFlashList
          data={data[0]?.top_scores}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          containerStyle={styles.ListContainer}
          contentContainerStyle={styles.FlashListContentContainer}
          emptyListMessage='No Top Scores Available'
          emptyListImage={noLeaderboards}
          horizontal={!!data[0].top_scores?.length}
        />
      </View>
      <View style={styles.ScoreContainer}>
        <View style={styles.ScoreTitleContainer}>
          <CustomImage source={historyYellow} style={styles.ImageIcon} resizeMode='contain' />
          <CustomFastText style={styles.ScoreTitle}>Recent Scores</CustomFastText>
        </View>
        <CustomFlashList
          data={data[0]?.recent_activities || []}
          renderItem={renderItem}
          estimatedItemSize={ITEM_HEIGHT}
          keyExtractor={(_, index) => index.toString()}
          containerStyle={styles.ListContainer}
          contentContainerStyle={styles.FlashListContentContainer}
          emptyListImage={noLeaderboards}
          horizontal={!!data[0]?.top_scores?.length}
        />
      </View>
    </Animated.View>
  )

}

export const CareerLayout = memo(CareerLayoutComponent)