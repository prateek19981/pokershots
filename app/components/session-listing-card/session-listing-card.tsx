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
import { SVGS } from '@poker-shots/assets'
import { GAME_TYPE_VS_IMAGE } from './session-listing-card.constants'

const DashedLine = (): JSX.Element => (
  <Svg height="5" width="100%">
    <Line x1="0" y1="5" x2="100%" y2="5" stroke={colors.palette.greyD3D} strokeWidth="2" strokeDasharray="4 4" />
  </Svg>
)

const RANK_TO_CONTAINER = {
  RANK_TO_HEADER_STYLE: {
    1: { backgroundColor: colors.palette.yellowFBA9 },
    2: { backgroundColor: colors.palette.greyE9E },
    3: { backgroundColor: colors.palette.redAE34 }
  },
  RANK_TO_CONTAINER_STYLE: {
    1: { borderColor: colors.palette.yellowF7 },
    2: { borderColor: colors.palette.grayBE },
    3: { borderColor: colors.palette.orange43 }
  },
  RANK_TO_ICON: {
    1: <SVGS.FirstRankIcon style={styles.RankIconStyle} />,
    2: <SVGS.SecondRankIcon style={styles.RankIconStyle} />,
    3: <SVGS.ThirdRankIcon style={styles.RankIconStyle} />
  }
}

const getHeaderStyle = (rank: number) => RANK_TO_CONTAINER.RANK_TO_HEADER_STYLE[rank] || { backgroundColor: colors.palette.greyF2 }

const getInformationContainerStyle = (rank: number) =>
  RANK_TO_CONTAINER.RANK_TO_CONTAINER_STYLE[rank] || { borderColor: colors.palette.greyE9E }

const getRankIcon = (rank: number) => RANK_TO_CONTAINER.RANK_TO_ICON[rank] || <></>

const getAmountBlockIcon = (isPnl, isTournament, amount_won) => {
  if (isTournament) {
    if (Number(amount_won) === 1) {
      return (
        <View style={styles.TicketsIconContainer}>
          <SVGS.TicketsIcon />
        </View>
      )
    } else if (Number(amount_won) === 0) {
      return (
        <View>
          <SVGS.NoProfitNoLossTournamentIcon />
        </View>
      )
    }
  }
  return isPnl ? (
    <CustomImage source={getImage('session_listing_profit')} resizeMode="contain" style={styles.AmountSectionIcon} />
  ) : (
    <CustomImage source={getImage('session_listing_loss')} resizeMode="contain" style={styles.AmountSectionIcon} />
  )
}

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

  const vpip = data?.vpip_value
  const ev_value = data?.ev_value
  const ev_value_bb = data?.ev_value_bb
  const isPnlForEV = !ev_value?.includes('-')

  const isPnl = isTournament ? !data?.profit_loss?.includes('-') : !data?.win_amount?.includes('-')

  const renderPnlSectionForCashGames = () => (
    <View style={styles.PnlContainerForCash}>
      <View style={styles.topPnlContainerForCash}>
        <View style={styles.AmountBlockContainer}>
          <CustomImage source={getImage('session_listing_amount')} resizeMode="contain" style={styles.AmountSectionIcon} />
          <View style={styles.AmountDetailsSection}>
            <View style={styles.AmountDetailTop}>
              <Text style={styles.AmountText}>{data?.total_buyin || '-'}</Text>
              <Text style={styles.BbText}>{`(${data?.buyin_bb || '-'}BB)`}</Text>
            </View>
            <Text style={styles.AmountTitleText}>{isTournament ? 'Stakes' : 'Buy-In'}</Text>
          </View>
        </View>
        <View style={styles.VpipBlockContainer}>
          <CustomImage source={getImage('vpip_mobile')} resizeMode="contain" style={styles.AmountSectionIcon} />
          <View style={styles.AmountDetailsSection}>
            <View style={styles.AmountDetailTop}>
              <Text style={styles.AmountText}>{vpip ? `${vpip}%` : '-'}</Text>
            </View>
            <Text style={styles.AmountTitleText}>{'VPIP'}</Text>
          </View>
        </View>
      </View>
      <View style={styles.bottomPnlContainerForCash}>
        <View style={styles.AmountBlockContainer}>
          {getAmountBlockIcon(isPnl, isTournament, data?.amount_won)}
          <View style={styles.AmountDetailsSection}>
            <View style={styles.AmountDetailTop}>
              <Text style={[styles.AmountText, isPnl ? styles.GreenText : styles.RedText]}>{data?.win_amount || '-'}</Text>
              <Text style={[styles.BbText, isPnl ? styles.GreenText : styles.RedText]}>{`(${data?.profit_loss_bb || '-'}BB)`}</Text>
            </View>
            <Text style={styles.AmountTitleText}>{isTournament ? 'Winnings' : 'Profit/Loss'}</Text>
          </View>
        </View>
        <View style={styles.AmountBlockContainer}>
          {getAmountBlockIcon(isPnlForEV, isTournament, ev_value)}
          <View style={styles.AmountDetailsSection}>
            <View style={styles.AmountDetailTop}>
              <Text style={[styles.AmountText, isPnlForEV ? styles.GreenText : styles.RedText]}>{ev_value || '-'}</Text>
              <Text style={[styles.BbText, isPnlForEV ? styles.GreenText : styles.RedText]}>{`(${ev_value_bb || '-'}BB)`}</Text>
            </View>
            <Text style={styles.AmountTitleText}>{'EV Profit/Loss'}</Text>
          </View>
        </View>
      </View>
    </View>
  )

  const renderPnlSectionForTournaments = () => (
    <View style={styles.PnlContainer}>
      <View style={styles.AmountBlockContainer}>
        <CustomImage source={getImage('session_listing_amount')} resizeMode="contain" style={styles.AmountSectionIcon} />
        <View style={styles.AmountDetailsSection}>
          <View style={styles.AmountDetailTop}>
            <Text style={styles.AmountText}>{data?.total_buyin || '-'}</Text>
          </View>
          <Text style={styles.AmountTitleText}>{isTournament ? 'Stakes' : 'Buy-In'}</Text>
        </View>
      </View>
      <View style={styles.AmountBlockContainer}>
        {getAmountBlockIcon(isPnl, isTournament, data?.amount_won)}
        <View style={styles.AmountDetailsSection}>
          <View style={styles.AmountDetailTop}>
            <Text
              style={[
                styles.AmountText,
                Number(data?.amount_won) === 0
                  ? styles.BlackText // Add condition for black color
                  : isPnl
                  ? styles.GreenText
                  : styles.RedText
              ]}
            >
              {Number(data?.amount_won) === 0
                ? '0' // Show "0" if amount_won is zero
                : Number(data?.amount_won) !== 1
                ? data?.amount_won || '-'
                : data?.win_amount || '-'}
            </Text>

            {Number(data?.amount_won) === 1 && <Text style={styles.TicketText}>Ticket</Text>}
          </View>
          <Text style={styles.AmountTitleText}>{isTournament ? 'Winnings' : 'Profit/Loss'}</Text>
        </View>
      </View>
    </View>
  )

  return (
    <CustomTouchableOpacity onPress={onItemPresss}>
      <View style={[styles.Container, isTournament && getHeaderStyle(data?.rank)]}>
        <View style={styles.TopContainer}>
          {isTournament ? (
            <View>
              {getRankIcon(data?.rank)}
              <Text style={styles.TournamentHeaderText}>{data?.tournament_name || ''}</Text>
            </View>
          ) : (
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
        <View style={[styles.BottomContainer, isTournament && getInformationContainerStyle(data?.rank)]}>
          <View style={styles.GameDetailsContainer}>
            {isTournament ? (
              <View style={styles.CardItem}>
                <SVGS.RankIcon width={24} height={24} />
                <Text style={styles.Value}>{data?.rank || '-'}</Text>
                <Text style={styles.DisplayText}> Rank</Text>
              </View>
            ) : (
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
          {isTournament ? renderPnlSectionForTournaments() : renderPnlSectionForCashGames()}
        </View>
      </View>
    </CustomTouchableOpacity>
  )
}
