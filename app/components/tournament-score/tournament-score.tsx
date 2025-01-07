import React, { memo, JSX, FC } from 'react'
import { View } from 'react-native'
import { styles } from './tournament-score.styles'
import { CustomShadowedView, CustomImage, CustomFastText, CustomImageSource } from '@poker-shots/components'
import moment from 'moment'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'
import { getImage } from '@poker-shots/assets'

interface ImageMapProps {
  rank: number
  imageUrl: CustomImageSource | string
}

export const rankImageMap: ImageMapProps[] = [{
  rank: 1,
  imageUrl: getImage('rank_one')
},
{
  rank: 2,
  imageUrl: getImage('rank_two')
},
{
  rank: 3,
  imageUrl: getImage('rank_three')
}]

interface TournamentScoreProps {
  rank: number
  tournamentName: string
  prizeCoinTypeId: number
  prize: number
  date: string
}

interface IRankProps {
  itemRank: number
}

const TicketPrize: FC = () => (
  <View style={styles.PrizeContainer}>
    <CustomFastText style={styles.PrizeLabel}>Prize:</CustomFastText>
    <CustomImage source={getImage('tournamentTicketIcon')} style={styles.PrizeImage} />
    <CustomFastText style={styles.PrizeTicket}>Ticket</CustomFastText>
  </View>
)

const Rank = memo((props: IRankProps) => {
  const { itemRank } = props
  const rankImage = rankImageMap.find((item) => item.rank === itemRank)

  if (rankImage) {
    return <CustomImage source={rankImage.imageUrl} style={styles.RankImage} resizeMode={'contain'} />
  }
  return (
    <CustomFastText style={[styles.RankText, String(itemRank).length > 2 && styles.RankTextSmall]} numberOfLines={1}>
      {itemRank}
    </CustomFastText>
  )
})
const TournamentScoreComponent = (props: TournamentScoreProps): JSX.Element => {
  const { rank, tournamentName, prizeCoinTypeId, date, prize } = props

  return (
    <CustomShadowedView style={styles.ListItemContainer}>
      <View style={styles.RankContainer}>
        <Rank itemRank={Number(rank)} />
        <CustomFastText style={styles.RankLabel}>Rank</CustomFastText>
      </View>
      <View style={styles.NameContainer}>
        <View style={styles.NameDateContainer}>
          <CustomFastText
            style={styles.TournamentName}
            numberOfLines={1}
            ellipsizeMode='tail'> {tournamentName}</CustomFastText>
          <CustomFastText style={styles.Date}>
            {moment(date).format('DD,MMM,YYYY')}
          </CustomFastText>
        </View>
        <View style={styles.Divider} />
        {
          prizeCoinTypeId === 8
            ? <TicketPrize />
            : (
              <View style={styles.PrizeContainer}>
                <CustomImage source={getImage('tournamentTicketIcon')} style={styles.PrizeImage} />
                <CustomFastText style={styles.Prize}>
                  {'\u20B9'}{convertNumberToCommasKLC(prize, false, true)}{ }
                </CustomFastText>
              </View>
            )
        }
      </View>
    </CustomShadowedView>
  )
}

export const TournamentScore = memo(TournamentScoreComponent)
