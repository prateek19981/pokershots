import React, { FC, JSX } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './session-listing-card.styles'
import { GameVariantColorPresets, GameVariants } from '../../constants/game.constants'
import Svg, { Line } from 'react-native-svg'
import { colors } from '@poker-shots/theme'
import { CustomImage } from '../custom-image'
import { SessionData } from '@poker-shots/screens'
import { getImage } from '@poker-shots/assets'

const DashedLine = (): JSX.Element => (
  <Svg height="5" width="100%">
    <Line x1="0" y1="5" x2="100%" y2="5" stroke={colors.palette.greyD3D} strokeWidth="2" strokeDasharray="4 4" />
  </Svg>
)

interface SessionListPropType {
  data: SessionData
  onItemPresss?: () => void
}

export const SessionListingCard: FC<SessionListPropType> = ({ data, onItemPresss }): JSX.Element => {
  const { minigames_type_id, session_start_time, small_blind, big_blind, number_of_hands, total_buyin, win_amount, profit_loss_bb } = data
  const isPnl = Number(win_amount) > 0

  return (
    <TouchableOpacity onPress={onItemPresss}>
      <View style={styles.Container}>
        <View style={styles.TopContainer}>
          <View style={[styles.GameFormatContainer, { backgroundColor: GameVariantColorPresets[minigames_type_id].backgroundColor }]}>
            <Text style={styles.GameFormatText}>{GameVariants[minigames_type_id]}</Text>
          </View>
        </View>
        <View style={styles.BottomContainer}>
          <View style={styles.GameDetailsContainer}>
            <View style={styles.CardItem}>
              <CustomImage source={getImage('session_listing_games_chip')} resizeMode="contain" style={styles.Icon} />
              <Text style={styles.Value}>{`(${small_blind}/${big_blind})`}</Text>
              <Text style={styles.DisplayText}>Blinds</Text>
            </View>
            <View style={styles.CardItem}>
              <CustomImage source={getImage('session_listing_card_deck')} resizeMode="contain" style={styles.Icon} />
              <Text style={styles.Value}>{number_of_hands}</Text>
              <Text style={styles.DisplayText}>Hands</Text>
            </View>
            <Text style={styles.SessionDate}>{session_start_time}</Text>
          </View>
          <DashedLine />
          <View style={styles.PnlContainer}>
            <View style={styles.AmountBlockContainer}>
              <CustomImage source={getImage('session_listing_amount')} resizeMode="contain" style={styles.AmountSectionIcon} />
              <View style={styles.AmountDetailsSection}>
                <View style={styles.AmountDetailTop}>
                  <Text style={styles.AmountText}>{total_buyin}</Text>
                  <Text style={styles.BbText}>{`(${big_blind} BB)`}</Text>
                </View>
                <Text style={styles.AmountTitleText}>Buy In</Text>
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
                  <Text style={[styles.AmountText, isPnl ? styles.GreenText : styles.RedText]}>{win_amount}</Text>
                  <Text style={[styles.BbText, isPnl ? styles.GreenText : styles.RedText]}>{`(${profit_loss_bb} BB)`}</Text>
                </View>
                <Text style={styles.AmountTitleText}>Profit/Loss</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}
