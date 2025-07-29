import { View } from 'react-native'
import { CustomImage } from '../../custom-image'
import { getImage } from '@poker-shots/assets'
import { styles } from './icon-component.module.styles'
import React from 'react'
import { IconComponentProps } from '../hand-listing-item.types'
import { SESSION_LISTING_LOSS, SESSION_LISTING_PROFIT } from '../hand-listing.constants'

const IconComponent = (props: IconComponentProps): JSX.Element => {

  const { isWinningAmountZero, isWinning } = props

  if (isWinningAmountZero) {
    const winningStatusIcon = isWinning ? SESSION_LISTING_PROFIT : SESSION_LISTING_LOSS
    return (
      <View style={styles.FlexContainerBetween}>
        <CustomImage source={getImage(winningStatusIcon)} resizeMode="contain" style={styles.AmountSectionIcon} />
      </View>
    )
  }

  return (
    <CustomImage
      source={isWinning ? getImage(SESSION_LISTING_PROFIT) : getImage(SESSION_LISTING_LOSS)}
      resizeMode="contain"
      style={styles.AmountSectionIcon}
    />
  )
}

export default React.memo(IconComponent)