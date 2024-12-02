import React, { JSX } from 'react'
import { Text, View } from 'react-native'
import { styles } from './session-listing-card.styles'
import { GameVariantColorPresets, GameVariants } from '../../constants/game.constants'
import Svg, { Line } from 'react-native-svg'
import { colors } from 'app/theme/colors'
import { CustomImage } from '../custom-image'
import { SessionData } from 'app/screens/EVChartsScreen'


const DashedLine = (): JSX.Element => {
    return (
          <Svg height="5" width="100%">
            <Line
                x1="0"
                y1="5"
                x2="100%"
                y2="5"
                stroke={colors.palette.greyD3D}
                strokeWidth="2"
                strokeDasharray="4 4"
            />
        </Svg>  
    )
}


export const SessionListingCard = ({data} : {data: SessionData}): JSX.Element => {
    const {gameId , gameSmallBlind , gameBigBlind , noOfHands , buyInAmount , buyInAmountInBb , pnlAmount , isPnl , pnlAmountInBB} = data
    return (
    <View style={styles.Container}>
        <View style={styles.TopContainer}>
            <View style={[styles.GameFormatContainer, { backgroundColor: GameVariantColorPresets[gameId].backgroundColor }]}>
                <Text style={styles.GameFormatText}>{GameVariants[gameId]}</Text>
            </View>
        </View>
        <View style={styles.BottomContainer}>
            <View style={styles.GameDetailsContainer}>
            <View style={styles.CardItem}>
            <CustomImage source={require('../../assets/images/session-listing-card/games-chip.webp')} resizeMode='contain' style={styles.Icon} />
            <Text style={styles.Value}>{`(${gameSmallBlind}/${gameBigBlind})`}</Text>
            <Text style={styles.DisplayText}>Blinds</Text>
        </View>  
        <View style={styles.CardItem}>
            <CustomImage source={require('../../assets/images/session-listing-card/card-deck.webp')} resizeMode='contain' style={styles.Icon} />
            <Text style={styles.Value}>{noOfHands}</Text>
            <Text style={styles.DisplayText}>Hands</Text>
        </View>
        <Text style={styles.SessionDate}>03 Jun,1:25AM</Text>
            </View>
            <DashedLine />
            <View style={styles.PnlContainer}>
                <View style={styles.AmountBlockContainer}>
                    <CustomImage source={require('../../assets/images/session-listing-card/amount.webp')} resizeMode='contain' style ={styles.AmountSectionIcon} />
                    <View style={styles.AmountDetailsSection}>
                        <View style ={styles.AmountDetailTop}>
                            <Text style = {styles.AmountText}>{buyInAmount}</Text>
                            <Text style = {styles.BbText}>{`(${buyInAmountInBb} BB)`}</Text>
                        </View>
                        <Text style = {styles.AmountTitleText}>Buy In</Text>
                    </View>
                </View>
                <View style={styles.AmountBlockContainer}>
                    {isPnl ? (
                        <CustomImage source={require('../../assets/images/session-listing-card/profit.webp')} resizeMode='contain' style ={styles.AmountSectionIcon} />
                    ) : (
                        <CustomImage source={require('../../assets/images/session-listing-card/loss.webp')} resizeMode='contain' style ={styles.AmountSectionIcon} />
                    )}
                    
                    <View style={styles.AmountDetailsSection}>
                        <View style ={styles.AmountDetailTop}>
                            <Text style = {[styles.AmountText , isPnl ? styles.GreenText : styles.RedText]}>{pnlAmount}</Text>
                            <Text style = {[styles.BbText , isPnl ? styles.GreenText : styles.RedText]}>{`(${pnlAmountInBB} BB)`}</Text>
                        </View>
                        <Text style = {styles.AmountTitleText}>Profit/Loss</Text>
                    </View>
                </View>
            </View>
        </View>
    </View>
    )
}