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
      backgroundColor: colors.palette.purpleAFF,
      customInfoBoxContainerStyle: styles.customInfoBoxContainerStyle
    },
    {
      title: 'Winning Amount',
      value: info?.winningAmount,
      backgroundColor: colors.palette.green9B0,
      customInfoBoxContainerStyle: styles.customInfoBoxContainerStyle
    },
    {
      title: 'Winning | Losing Hands',
      value: info?.winningAndLosingHands,
      backgroundColor: colors.palette.yellowFAF,
      customInfoBoxContainerStyle: styles.customInfoBoxContainerStyle
    },
    {
      title: 'Win Rate',
      value: info?.winRate,
      backgroundColor: colors.palette.redFFC,
      customInfoBoxContainerStyle: styles.customInfoBoxContainerStyle
    }
  ]

  return (
    <>
      <HomeDetailCard showBanner={false} infoBoxes={OPPONENTS_OVERVIEW} showHomeDetailsContainer={false} showTimePlayed={false} />
      {listTitle ? <Text style={styles.Title}>{listTitle}</Text> : null}
    </>
  )
}
