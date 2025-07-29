import { View } from 'react-native'
import { CustomImage } from '../../custom-image'
import { getImage } from '@poker-shots/assets'
import { styles } from './profit-loss-icon-component.module.styles'
import React, { useCallback, useMemo } from 'react'
import { IconComponentProps } from '../hand-listing-item.props'
import { SESSION_LISTING_LOSS, SESSION_LISTING_PROFIT } from '../hand-listing.constants'

const ProfitLossIconComponent = (props: IconComponentProps): JSX.Element => {

  const { isWinningAmountZero, isWinning } = props

  const getWinningStatusIcon = useCallback(() => isWinning ? SESSION_LISTING_PROFIT : SESSION_LISTING_LOSS, [isWinning])
  const winningStatusImg = useMemo(() => getImage(getWinningStatusIcon()), [getWinningStatusIcon])

  if (isWinningAmountZero) {
    const winningStatusIcon = getWinningStatusIcon()
    return (
      <View style={styles.FlexContainerBetween}>
        <CustomImage source={getImage(winningStatusIcon)} resizeMode="contain" style={styles.AmountSectionIcon} />
      </View>
    )
  }

  return (
    <CustomImage
      source={winningStatusImg}
      resizeMode="contain"
      style={styles.AmountSectionIcon}
    />
  )
}

export default React.memo(ProfitLossIconComponent)