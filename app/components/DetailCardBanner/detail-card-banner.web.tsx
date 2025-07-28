import React from 'react'
import { BannerLayout } from './components/BannerLayout.web'
import { TournamentContent } from './components/TournamentContent.web'
import { RegularContent } from './components/RegularContent.web'
import { IDetailCardBannerProps } from './detail-card-banner.props'

export const DetailCardBanner: React.FC<IDetailCardBannerProps> = (props) => {
  const { isTournament = false, customBannerContainerHeight, ...rest } = props

  return (
    <BannerLayout height={customBannerContainerHeight}>
      {isTournament ? <TournamentContent {...rest} /> : <RegularContent {...rest} />}
    </BannerLayout>
  )
}
