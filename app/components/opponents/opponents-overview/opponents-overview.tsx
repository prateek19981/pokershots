import React from 'react'
import { Text } from 'react-native'
import { styles } from './opponents-overview.styles'
import { HomeDetailCard } from '../..'
import { colors } from '@poker-shots/theme'
import { kConverter } from '../../../screens/pokershot-home/cash-section'
import { getIsWeb } from '@poker-shots/utils'

interface OpponentsOverviewProps {
  info: any
  listTitle: string
  opponentCount: number
}

export const OpponentsOverview = (props: OpponentsOverviewProps) => {
  const { info = {}, listTitle = '', opponentCount = 0 } = props
  const isWeb = getIsWeb()

  const winningAmount = info?.winningAmount
  const numberOfHands = info?.numberOfHands

  const OPPONENTS_OVERVIEW = [
    {
      title: 'Number Of Hands',
      value: parseInt(numberOfHands) === 0 ? '-' : numberOfHands,
      backgroundColor: colors.palette.purpleAFF,
      customInfoBoxContainerStyle: styles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: styles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: styles.CustomInfoBoxValueStyle,
      height: 68
    },
    {
      title: 'Winning Amount',
      value: parseInt(winningAmount) === 0 ? '-' : winningAmount,
      backgroundColor: colors.palette.green9B0,
      customInfoBoxContainerStyle: styles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: styles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: styles.CustomInfoBoxValueStyle,
      height: 68
    },
    {
      title: 'Winning / Losing Hands',
      value: info?.winningAndLosingHands,
      backgroundColor: colors.palette.yellowFAF,
      customInfoBoxContainerStyle: styles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: styles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: styles.CustomInfoBoxValueStyle,
      height: 68
    },
    {
      title: 'Win Rate',
      value: `${+info?.winRate !== 0 ? `${info?.winRate}BB` : '-'}`,
      backgroundColor: colors.palette.redFFC,
      customInfoBoxContainerStyle: styles.CustomInfoBoxContainerStyle,
      customInfoBoxTitleStyle: styles.CustomInfoBoxTitleStyle,
      customInfoBoxValueStyle: styles.CustomInfoBoxValueStyle,
      height: 68
    }
  ]

  return (
    <>
      <HomeDetailCard
        showBanner={false}
        shadow={false}
        infoBoxes={OPPONENTS_OVERVIEW}
        showHomeDetailsContainer={false}
        showTimePlayed={false}
        customHomeDetailCardStyle={styles.Padding}
        isWeb={isWeb}
      />
      {opponentCount ? <Text style={styles.Title}>{listTitle}</Text> : null}
    </>
  )
}
