import React, { FC, useMemo } from 'react'
import { View } from 'react-native'
import { ProfileHeader, LoaderView, NetworkError } from '@poker-shots/components'
import { getAvatarImage, getImage, SVGS } from '@poker-shots/assets'
import { styles } from './pokershot-home.style'
import { CashComponentSection } from './cash-section/cash-section'
import { useQuery } from '@tanstack/react-query'
import { Api, AppConfig } from '@poker-shots/services'
import { UserData } from '@poker-shots/types'
import { PokerShotsHomeNavigator } from '../../navigation/pokershots-home-navigator/pokershots-home-navigator'
import { Section } from './pokershot-home.utils'
import { getIsWeb } from '@poker-shots/utils'
import OverViewHeader from '../../components/overview-header'
import { WebSocketProvider } from '../../components/web-socket-provider/WebSocketProvider'
import { API_TOKEN } from '../../config/token'

interface PokerShotsHomeProps {
  route: any
}

// Screens
export const PokerShotHome: FC<PokerShotsHomeProps> = (props) => {
  const { tabName } = props.route?.params || {}

  const fetchUserData = async () => {
    const result = await Api.getUserInfo({})
    const userData = result?.response?.data?.[0]
    if (userData && userData.user_id) {
      AppConfig.userId = userData.user_id
    }
    return userData
  }

  const { data, isLoading, isError, refetch } = useQuery<UserData>({
    queryKey: ['user-info'],
    queryFn: fetchUserData
  })

  const userDetails = useMemo(
    () => ({
      profilePicture: getAvatarImage(data?.rank?.avatar_img ? `image_avatar_${data?.rank?.avatar_img}` : 'none'),
      username: data?.username,
      backgroundImage: getImage('profile_bg'),
      skillScore: Math.floor(data?.user_skill_score?.skill_score ?? 0),
      skillScoreRank: Math.floor(data?.user_skill_score?.skill_score_rank ?? 0),
      scoreDiff: data?.user_skill_score?.score_diff || 0,
      rankDiff: data?.user_skill_score?.rank_diff || 0,
      user_id: data?.user_id
    }),
    [data]
  )

  if (isError) {
    return <NetworkError onRetry={refetch} />
  }

  if (isLoading) {
    return <LoaderView />
  }

  const sections: Section[] = [
    {
      type: 'CURRENT_COMPONENT',
      label: 'CURRENT_COMPONENT'
    },
    {
      type: 'LAST_COMPONENT',
      label: 'LAST_COMPONENT'
    }
  ]

  const tabs = [
    {
      key: 'CASH_GAME',
      type: 'CASH_GAME',
      IconComponent: SVGS.CashGames,
      label: 'Cash Games',
      component: () => <CashComponentSection sections={sections} isTournament={false} />
    },
    {
      key: 'TOURNAMENTS',
      type: 'TOURNAMENTS',
      IconComponent: SVGS.TournamentIcon,
      label: 'Tournaments',
      component: () => <CashComponentSection sections={sections} isTournament={true} />
    }
  ]
  console.log({userDetails})
  console.log('userId', data?.user_id)
  const channel = `common:testgpt#${data?.user_id}`
  const token = getIsWeb() ? (localStorage.getItem('authToken') || API_TOKEN) : API_TOKEN

  return (
    <>
      <View style={styles.container}>
        {!getIsWeb() && <ProfileHeader userDetails={userDetails} />}
        <WebSocketProvider channel={channel} modelType='bedrock' userData={{...userDetails}}>
          <PokerShotsHomeNavigator tabs={tabs} tabName={tabName} />

        </WebSocketProvider>

        {getIsWeb() && <OverViewHeader userDetails={userDetails} />}
      </View>
    </>
  )
}
