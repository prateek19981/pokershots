import React, { memo, JSX, useRef, FC } from 'react'
import { ImageStyle, TextStyle, View, ViewStyle } from 'react-native'
import {AVATAR_CROWN_GRADIENT_COLORS, AVATAR_GRADIENT_COLORS, styles} from './skill-card.styles'
import { CareerDataProps } from '@poker-shots/utils'
import { ISkillCardFlipViewRef, SkillCardFlipView } from '../skill-card-flip-view'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { CustomTouchableOpacity, CustomImageBackground, CustomImage, CustomFastText, CustomShadowedView } from '@poker-shots/components'
import { TriangleDown, TriangleUp } from '../shapes'
import { colors } from '@poker-shots/theme'
import Icon from '@expo/vector-icons/AntDesign'
import { getAvatarIcon, getAvatarImage } from '@poker-shots/assets'
import { LinearGradient } from 'expo-linear-gradient'
import { ESkillScorePlayerType, SkillNumber } from '../skill-number'
import { skillCardVersusIconLight, skillCardRankBlueBg, skillCardRankRedBg, skillCardAheadCrown, skillCardHeaderBgDark } from '../../assets/images/career-header'
interface SkillCardProps {
  selfData: CareerDataProps
  otherData: CareerDataProps
}

enum AheadCrown {
  NONE = 0,
  OPPONENT = 1,
  SELF = 2
}

const getAheadCrown = (isSelf: boolean, skillScore: number, selfSkillScore: number): AheadCrown => {
  if (isSelf) {
    return AheadCrown.NONE
  } else if (skillScore > selfSkillScore) {
    return AheadCrown.OPPONENT
  } else if (skillScore < selfSkillScore) {
    return AheadCrown.SELF
  }
  return AheadCrown.NONE
}

interface IStatsHeaderProps {
  username: string
  selfUsername: string
  isSelf: boolean
  location: string
  selfLocation: string
  style: {
    VersusImage: ImageStyle
    UserNameContainer: ViewStyle
    UserNameText: TextStyle
    UserNameTextSelf: TextStyle
    UserNameTextSelfCenter: TextStyle
    UserNameInnerContainer: ViewStyle
    LocationText: TextStyle
    LocationTextSelf: TextStyle
    LocationTextSelfCenter: TextStyle
  }
}

interface ISkillCardHeaderProps {
  selfData: CareerDataProps
  otherData: CareerDataProps
  isSelf: boolean
}

interface ISkillCardAvatarProps {
  avatarId: number
  skillScore: number
  showAheadCrown: boolean
}

const SkillCardAvatar: FC<ISkillCardAvatarProps> = (props) => {
  const { avatarId, skillScore = 0, showAheadCrown } = props

  return (
    <View>
      <LinearGradient
        style={styles.AvatarRing}
        colors={showAheadCrown ? AVATAR_CROWN_GRADIENT_COLORS : AVATAR_GRADIENT_COLORS}
        locations={[0.2, 0.6, 0.8]}>
        <CustomImage source={getAvatarImage(getAvatarIcon(avatarId))} style={styles.UserAvatar} />
      </LinearGradient>
      {showAheadCrown ? <CustomImage source={skillCardAheadCrown} resizeMode={'contain'} style={styles.Crown} /> : null}
      <SkillNumber
        containerStyle={styles.SkillScoreContainer}
        textContainerStyle={styles.SkillScoreTextContainer}
        skillScore={skillScore}
        playerType={ESkillScorePlayerType.GENERIC}
      />
    </View>
  )
}

const StatsHeader: FC<IStatsHeaderProps> = ({ username, selfUsername, isSelf, style, location, selfLocation }) => {
  const locationFormatted =  location ?? ''
  const selfLocationFormatted = selfLocation ?? ''

  return (
    <View style={style.UserNameContainer}>
      {isSelf
        ? null
        : (
          <>
            <View style={style.UserNameInnerContainer}>
              <CustomFastText style={style.UserNameText} numberOfLines={1} ellipsizeMode={'tail'}>
                {username}
              </CustomFastText>
              <CustomFastText style={style.LocationText} numberOfLines={1} ellipsizeMode={'tail'}>
                {locationFormatted}
              </CustomFastText>
            </View>
            <CustomImage
              source={skillCardVersusIconLight}
              style={style.VersusImage}
            />
          </>
        )}
      <View style={style.UserNameInnerContainer}>
        <CustomFastText style={style.UserNameTextSelf} numberOfLines={1} ellipsizeMode={'tail'}>
          {selfUsername}
        </CustomFastText>
        <CustomFastText style={style.LocationTextSelf} numberOfLines={1} ellipsizeMode={'tail'}>
          {selfLocationFormatted}
        </CustomFastText>
      </View>
    </View>
  )
}

const SkillCardHeader: FC<ISkillCardHeaderProps> = (props) => {
  const { isSelf, selfData, otherData } = props
  const aheadCrown = getAheadCrown(isSelf, otherData?.skill_score?.skill_score ?? 0, selfData?.skill_score?.skill_score ?? 0)

  return (
    <CustomImageBackground
      source={skillCardHeaderBgDark}
      resizeMode={'stretch'}
      style={styles.VersusAvatarContainer}
    >
      {isSelf
        ? null
        : (
          <>
            <View style={styles.VersusDataHeaderColumn}>
              <CustomImageBackground source={skillCardRankRedBg} resizeMode={'contain'} style={styles.RankContainer}>
                <CustomFastText style={styles.RankTextLabel}>{'Rank: '}</CustomFastText>
                <CustomFastText style={styles.RankText}>{otherData?.skill_score?.skill_score_rank ? convertNumberToCommasKLC(otherData?.skill_score.skill_score_rank, false, true, true, false) : '-'}</CustomFastText>
              </CustomImageBackground>
              <SkillCardAvatar
                avatarId={Number(otherData?.image)}
                skillScore={otherData?.skill_score?.skill_score}
                showAheadCrown={aheadCrown === AheadCrown.OPPONENT}
              />
            </View>
            <View style={styles.HeaderLabelContainer}>
              <View style={styles.HeaderDivider} />
              <CustomTouchableOpacity style={styles.Parallelogram}  activeOpacity={0.95}>
                <TriangleDown style={styles.ParallelogramLeft} />
                <TriangleUp style={styles.ParallelogramRight} />
                <View style={styles.ParallelogramInner}>
                  <CustomFastText style={styles.SkillText}>SKILL</CustomFastText>
                  <View style={styles.ScoreTextContainer}>
                    <CustomFastText style={styles.ScoreText}>SCORE</CustomFastText>
                    <Icon name='infocirlceo' color={ colors.palette.blue04} size={8} />
                  </View>
                </View>
              </CustomTouchableOpacity>
            </View>
          </>
        )}
      <View style={styles.VersusDataHeaderColumn}>
        <CustomImageBackground source={skillCardRankBlueBg} resizeMode={'contain'} style={styles.RankContainer}>
          <CustomFastText style={styles.RankTextLabel}>{'Rank: '}</CustomFastText>
          <CustomFastText style={styles.RankText}>{selfData?.skill_score?.skill_score_rank ? convertNumberToCommasKLC(selfData?.skill_score?.skill_score_rank, false, true, true, false) : '-'}</CustomFastText>
        </CustomImageBackground>
        <SkillCardAvatar
          avatarId={Number(selfData?.image)}
          skillScore={selfData?.skill_score?.skill_score}
          showAheadCrown={aheadCrown === AheadCrown.SELF}
        />
      </View>
    </CustomImageBackground>
  )
}

const SkillCardComponent = (props: SkillCardProps): JSX.Element => {
  const { selfData, otherData} = props

  const skillCardFlipViewRef = useRef<ISkillCardFlipViewRef>(null)
  return (
    <View style={styles.Container}>
      <View style={styles.StatsVersusContainerInner}>
        <SkillCardHeader
          isSelf={false}
          selfData ={selfData}
          otherData={otherData}
        />
      </View>
      <CustomShadowedView style={styles.VersusStatContainer}>
        <StatsHeader
          username={otherData?.username}
          selfUsername={selfData?.username}
          isSelf={false}
          style={styles}
          location={otherData?.location || ''}
          selfLocation={selfData?.location || ''}
        />
        <SkillCardFlipView
          ref ={skillCardFlipViewRef}
          isSelf={false}
          careerData ={otherData}
          selfCareerData={selfData}
        />
      </CustomShadowedView>
    </View>
  )
}

export const SkillCard = memo(SkillCardComponent)