import React from 'react'
import { Text } from 'react-native'
import { styles } from './opponents-overview.styles'
import { HomeDetailCard } from '../..'
import { Device } from '@poker-shots/utils'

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
      backgroundColor: '#CBCAFF'
    },
    {
      title: 'Winning Amount',
      value: info?.winningAmount,
      backgroundColor: '#ADE9B0'
    },
    {
      title: 'Winning | Losing Hands',
      value: info?.winningAndLosingHands,
      backgroundColor: '#FAF0D0'
    },
    {
      title: 'Win Rate',
      value: info?.winRate,
      backgroundColor: '#FFCBD1'
    }
  ]

  return (
    <>
      <HomeDetailCard
        infoBoxes={OPPONENTS_OVERVIEW}
        customStyle={styles.CardStyle}
        customWidth={(Device.screenWidth - 60) / 2}
        showHeader={false}
        showFullCard={false}
      />
      {listTitle ? <Text style={styles.Title}>{listTitle}</Text> : null}
    </>
  )
}
