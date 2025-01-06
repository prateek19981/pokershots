import React from 'react'
import { Text } from 'react-native'
import { styles } from './opponents-overview.styles'
import { HomeDetailCard } from '../..'
import { Device } from '@poker-shots/utils'
import { colors } from '@poker-shots/theme'

interface OpponentsOverviewProps {
  info: any
  listTitle: string
}

export const OpponentsOverview = (props: OpponentsOverviewProps) => {
  const { info = {}, listTitle = 'Your Opponents (10)' } = props

  const OPPONENTS_OVERVIEW = [
    {
      title: 'Number Of Hands',
      value: info?.numberOfHands,
      backgroundColor: colors.palette.purpleAFF
    },
    {
      title: 'Winning Amount',
      value: info?.winningAmount,
      backgroundColor: colors.palette.green9B0
    },
    {
      title: 'Winning | Losing Hands',
      value: info?.winningAndLosingHands,
      backgroundColor: colors.palette.yellowFAF
    },
    {
      title: 'Win Rate',
      value: info?.winRate,
      backgroundColor: colors.palette.redFFC
    }
  ]

  return (
    <>
      <HomeDetailCard
        infoBoxes={OPPONENTS_OVERVIEW}
        customStyle={styles.CardStyle}
        customWidth={(Device.screenWidth - 60) / 2}
        showTimePlayed={false}
        showHomeDetailsContainer={false}
      />
      {listTitle ? <Text style={styles.Title}>{listTitle}</Text> : null}
    </>
  )
}
