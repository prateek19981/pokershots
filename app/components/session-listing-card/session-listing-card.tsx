import React, { FC, JSX } from 'react'
import { Text, View, ViewStyle } from 'react-native'
import { styles } from './session-listing-card.styles'
import { GameVariantColorPresets, GameVariants } from '../../constants/game.constants'
import Svg, { Line } from 'react-native-svg'
import { colors } from '@poker-shots/theme'
import { CustomImage } from '../custom-image'
import { SessionData } from '@poker-shots/screens'
import { getImage } from '@poker-shots/assets'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

const DashedLine = (): JSX.Element => (
  <Svg height="5" width="100%">
    <Line x1="0" y1="5" x2="100%" y2="5" stroke={colors.palette.greyD3D} strokeWidth="2" strokeDasharray="4 4" />
  </Svg>
)

interface TournamentSessionData {
  user_id: number
  tournament_start_time: string
  tournament_name: string
  tournament_id: number
  total_buyin: string
  profit_loss: string
  rank: number
  minigames_type_id: number
}

interface SessionListPropType {
  data: SessionData | TournamentSessionData
  isTournament: boolean
  onItemPresss?: () => void
}

export const SessionListingCard: FC<SessionListPropType> = (props): JSX.Element => {
  const { data, isTournament, onItemPresss } = props

  const isPnl = isTournament ? !data?.profit_loss?.includes('-') : !data?.win_amount?.includes('-')
  const rank = data?.rank

  let rankColorGradingContainer: ViewStyle = { backgroundColor: colors.palette.greyF2 }
  let rankColorGradingBottomContainer: ViewStyle = { borderColor: colors.palette.greyE9E }
  if (rank === 1) {
    rankColorGradingContainer = styles.TopContainerGoldRank
    rankColorGradingBottomContainer = styles.BottomContainerGoldRank
  } else if (rank === 2) {
    rankColorGradingContainer = styles.TopContainerSilverRank
    rankColorGradingBottomContainer = styles.BottomContainerSilverRank
  } else if (rank === 3) {
    rankColorGradingContainer = styles.TopContainerBronzeRank
    rankColorGradingBottomContainer = styles.BottomContainerBronzeRank
  }

  return (
    <CustomTouchableOpacity onPress={onItemPresss}>
      <View style={[styles.Container, isTournament && rankColorGradingContainer]}>
        <View style={styles.TopContainer}>
          {isTournament
            ? (
              <View>
                <Text style={styles.TournamentHeaderText}>{data?.tournament_name || ''}</Text>
              </View>
            )
            : (
              <View
                style={[
                  styles.GameFormatContainer,
                  { backgroundColor: GameVariantColorPresets[data?.minigames_type_id || '1'].backgroundColor }
                ]}
              >
                <Text style={styles.GameFormatText}>{GameVariants[data?.minigames_type_id || '1']}</Text>
              </View>
            )}
        </View>
        <View style={[styles.BottomContainer, isTournament && rankColorGradingBottomContainer]}>
          <View style={styles.GameDetailsContainer}>
            {isTournament
              ? (
                <View style={styles.CardItem}>
                  <CustomImage source={getImage('tournament_rank_icon')} resizeMode="contain" style={styles.Icon} />
                  <Text style={styles.Value}>{data?.rank || '-'}</Text>
                  <Text style={styles.DisplayText}>Rank</Text>
                </View>
              )
              : (
                <>
                  <View style={styles.CardItem}>
                    <CustomImage source={getImage('session_listing_games_chip')} resizeMode="contain" style={styles.Icon} />
                    <Text style={styles.Value}>{`${data?.small_blind || '-'}/${data?.big_blind || '-'}`}</Text>
                    <Text style={styles.DisplayText}>Blinds</Text>
                  </View>
                  <View style={styles.CardItem}>
                    <CustomImage source={getImage('session_listing_card_deck')} resizeMode="contain" style={styles.Icon} />
                    <Text style={styles.Value}>{data?.number_of_hands || '-'}</Text>
                    <Text style={styles.DisplayText}>Hands</Text>
                  </View>
                </>
              )}
            <Text style={styles.SessionDate}>{isTournament ? data?.tournament_start_time || '-' : data?.session_start_time || '-'}</Text>
          </View>
          <DashedLine />
          <View style={styles.PnlContainer}>
            <View style={styles.AmountBlockContainer}>
              <CustomImage source={getImage('session_listing_amount')} resizeMode="contain" style={styles.AmountSectionIcon} />
              <View style={styles.AmountDetailsSection}>
                <View style={styles.AmountDetailTop}>
                  <Text style={styles.AmountText}>{data?.total_buyin || '-'}</Text>
                  {!isTournament ? <Text style={styles.BbText}>{`(${data?.big_blind || '-'}BB)`}</Text> : null}
                </View>
                <Text style={styles.AmountTitleText}>Buy-In</Text>
              </View>
            </View>
            <View style={styles.AmountBlockContainer}>
              {isPnl
                ? (
                  <CustomImage source={getImage('session_listing_profit')} resizeMode="contain" style={styles.AmountSectionIcon} />
                )
                : (
                  <CustomImage source={getImage('session_listing_loss')} resizeMode="contain" style={styles.AmountSectionIcon} />
                )}

              <View style={styles.AmountDetailsSection}>
                <View style={styles.AmountDetailTop}>
                  <Text style={[styles.AmountText, isPnl ? styles.GreenText : styles.RedText]}>
                    {isTournament ? data?.profit_loss || '-' : data?.win_amount || '-'}
                  </Text>
                  {!isTournament
                    ? (
                      <Text style={[styles.BbText, isPnl ? styles.GreenText : styles.RedText]}>{`(${data?.profit_loss_bb || '-'}BB)`}</Text>
                    )
                    : null}
                </View>
                <Text style={styles.AmountTitleText}>{isTournament ? 'Winnings' : 'Profit/Loss'}</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}
