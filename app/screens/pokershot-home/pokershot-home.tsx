import React, { useMemo } from 'react'
import { View, FlatList } from 'react-native'
import { MoreInfoModal, ProfileHeader, TabMenu, LoaderView, NetworkError } from '@baazi-games/poker-shots/components'
import { getAvatarImage, getImage } from 'app/assets/images'
import { styles } from './pokershot-home.style'
import { CashComponentSection } from './cash-section/cash-section'
import { useQuery } from '@tanstack/react-query'
import { Api } from '@baazi-games/poker-shots/services'
import { UserData } from 'app/types/user-info.type'

const HomeComponentMappings = [
  {
    type: 'PROFILE_HEADER'
  },
  {
    type: 'TOP_TAB',
    props: {
      tabs: [
        {
          type: 'CASH_GAME',
          icon: 'cash-multiple',
          label: 'Cash Games'
        },
        {
          type: 'TOURNAMENTS',
          icon: 'trophy-outline',
          label: 'Tournaments'
        }
      ]
    }
  },
  {
    type: 'CASH_GAME_SECTION',
    sections: [
      {
        type: 'CURRENT_COMPONENT',
        props: {}
      },
      {
        type: 'LAST_COMPONENT',
        props: {}
      }
    ]
  },
  {
    type: 'TOURNAMENTS_SECTION',
    props: {}
  }
]

// Screens
export const PokerShotHome = () => {

  const fetchUserData = async () => {
    const result = await Api.getUserInfo({ 'user_id': 4045271 })
    return result?.response?.data?.[0]
  }

  const { data, isLoading, isError, refetch } = useQuery<UserData>({
    queryKey: ['user-info'],
    queryFn: fetchUserData
  })

  const userDetails = useMemo(() => ({
    profilePicture: getAvatarImage(`image_avatar_${data?.rank?.avatar_img}`),
    username: data?.username,
    skillScore: Math.floor(data?.rank?.cumulative_score),
    rank: data?.rank?.rank,
    backgroundImage: getImage('profile_bg')
  }), [data])

  const renderComponent = ({ key, item }) => {
    switch (item.type) {
      case 'PROFILE_HEADER':
        return <ProfileHeader userDetails={userDetails} />
      case 'TOP_TAB':
        return <TabMenu tabs={item?.props?.tabs} />
      case 'CASH_GAME_SECTION':
        return <CashComponentSection sections={item.sections} />
      case 'LAST_COMPONENT':
        return <></>
    }
  }

  if (isError) {
    return <NetworkError onRetry={refetch}/>
  }

  if (isLoading) {
    return (
      <LoaderView />
    )
  }

  return (
    <>
      <MoreInfoModal />
      <View style={styles.container}>
        <FlatList
          data={HomeComponentMappings}
          renderItem={renderComponent}
          keyExtractor={(item, index) => `${item.type}_${index}`}
          stickyHeaderIndices={[1]}
        />
      </View>
    </>
  )
}
