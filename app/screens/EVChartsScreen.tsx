import { SessionListingCard } from 'app/components/session-listing-card';
import React, { useMemo } from 'react'
import { StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { Device } from '../utils';
import { colors } from '../theme';
import { CustomFlashList } from 'app/components/custom-flash-list/custom-flash-list';

export interface SessionData {
    gameId : number
    gameSmallBlind: number
    gameBigBlind : number
    noOfHands: number
    buyInAmount: string | number 
    buyInAmountInBb: number
    pnlAmount : string | number
    isPnl: boolean
    pnlAmountInBB: number 
}

const MockData: SessionData[] = [
    {
        gameId : 1,
        gameSmallBlind: 100,
        gameBigBlind : 200,
        noOfHands: 40,
        buyInAmount : '1k',
        buyInAmountInBb: 5,
        pnlAmount:'9.12k',
        isPnl: true,
        pnlAmountInBB :45.6

    },
    {
        gameId : 2,
        gameSmallBlind: 200,
        gameBigBlind : 400,
        noOfHands: 20,
        buyInAmount : '4k',
        buyInAmountInBb: 5,
        pnlAmount:'1.22k',
        isPnl: false,
        pnlAmountInBB :14.6

    },
    {
        gameId : 17,
        gameSmallBlind: 100,
        gameBigBlind : 200,
        noOfHands: 40,
        buyInAmount : '1k',
        buyInAmountInBb: 5,
        pnlAmount:'9.12k',
        isPnl: true,
        pnlAmountInBB :45.6

    },
    {
        gameId : 20,
        gameSmallBlind: 100,
        gameBigBlind : 200,
        noOfHands: 40,
        buyInAmount : '1k',
        buyInAmountInBb: 5,
        pnlAmount:'9.12k',
        isPnl: true,
        pnlAmountInBB :45.6

    },
    {
        gameId : 21,
        gameSmallBlind: 100,
        gameBigBlind : 200,
        noOfHands: 40,
        buyInAmount : '1k',
        buyInAmountInBb: 5,
        pnlAmount:'9.12',
        isPnl: true,
        pnlAmountInBB :45.6

    },
    {
        gameId : 2,
        gameSmallBlind: 200,
        gameBigBlind : 400,
        noOfHands: 20,
        buyInAmount : '4k',
        buyInAmountInBb: 5,
        pnlAmount:'1.22',
        isPnl: false,
        pnlAmountInBB :14.6

    },
    {
        gameId : 2,
        gameSmallBlind: 200,
        gameBigBlind : 400,
        noOfHands: 20,
        buyInAmount : '4k',
        buyInAmountInBb: 5,
        pnlAmount:'1.22',
        isPnl: false,
        pnlAmountInBB :14.6

    },
    {
        gameId : 2,
        gameSmallBlind: 200,
        gameBigBlind : 400,
        noOfHands: 20,
        buyInAmount : '4k',
        buyInAmountInBb: 5,
        pnlAmount:'1.22',
        isPnl: false,
        pnlAmountInBB :14.6

    },
    {
        gameId : 2,
        gameSmallBlind: 200,
        gameBigBlind : 400,
        noOfHands: 20,
        buyInAmount : '4k',
        buyInAmountInBb: 5,
        pnlAmount:'1.22',
        isPnl: false,
        pnlAmountInBB :14.6

    },
    {
        gameId : 2,
        gameSmallBlind: 200,
        gameBigBlind : 400,
        noOfHands: 20,
        buyInAmount : '4k',
        buyInAmountInBb: 5,
        pnlAmount:'1.22',
        isPnl: false,
        pnlAmountInBB :14.6

    },
    {
        gameId : 2,
        gameSmallBlind: 200,
        gameBigBlind : 400,
        noOfHands: 20,
        buyInAmount : '4k',
        buyInAmountInBb: 5,
        pnlAmount:'1.22k',
        isPnl: false,
        pnlAmountInBB :14.6

    },
    {
        gameId : 2,
        gameSmallBlind: 200,
        gameBigBlind : 400,
        noOfHands: 20,
        buyInAmount : '4k',
        buyInAmountInBb: 5,
        pnlAmount:'1.22k',
        isPnl: false,
        pnlAmountInBB :14.6

    },
    {
        gameId : 2,
        gameSmallBlind: 200,
        gameBigBlind : 400,
        noOfHands: 20,
        buyInAmount : '4k',
        buyInAmountInBb: 5,
        pnlAmount:'1.22',
        isPnl: false,
        pnlAmountInBB :14.6

    },
]

const renderItem = ({item} : {item : SessionData}):JSX.Element => {
    return (
        <SessionListingCard data={item} />
    )
}

const renderItemSeperator = ():JSX.Element => {
    return (
        <View style = {styles.ItemSeperator} />
    )
};

const renderHeader = ():JSX.Element => {
    return (
        <View style = {styles.HeaderContainer}>
             <Text style = {styles.HeaderTitle}>{`Sessions (${MockData.length})`}</Text>
        </View>
       
    )
};

export const EvChartsScreen = () => {
    return (
        <View style={styles.Container}>
             <View style = {styles.ListContainer}>
                <CustomFlashList 
                    data = {MockData}
                    renderItem={renderItem}
                    estimatedItemSize={150}
                    keyExtractor={(_ , index) => index.toString()}
                    ItemSeparatorComponent={renderItemSeperator}
                    containerStyle={styles.ListComponent}
                    ListHeaderComponent={renderHeader}
                />
             </View>
        </View>
       
    )
};

const styles = StyleSheet.create({
    Container : {
        flex: 1, 
        justifyContent:'flex-end',
        alignItems: 'flex-start',
        backgroundColor: colors.palette.white,
    } as ViewStyle,

    HeaderContainer : {
        alignItems:'flex-start',
        paddingVertical:Device.verticalScale(15),
    } as ViewStyle,

    HeaderTitle : {
        fontSize : 16,
        fontWeight: '700',
    } as TextStyle, 

    ListContainer : {
        height : Device.verticalScale(260),
        paddingBottom:Device.verticalScale(15),
        borderTopWidth: 1,
        borderTopColor :colors.palette.greyE9E
    } as ViewStyle,

    ItemSeperator : {
        height : Device.verticalScale(20),
    } as ViewStyle,

    ListComponent : {
        paddingHorizontal: Device.horizontalScale(10),
    } as ViewStyle, 
})