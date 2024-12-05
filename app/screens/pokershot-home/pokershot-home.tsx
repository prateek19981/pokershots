import React from 'react'
import { View, Text, ActivityIndicator, FlatList } from 'react-native'
import { ProfileHeader, TabMenu } from '@baazi-games/poker-shots/components'
import { getImage } from 'app/assets/images'
import { useQuery } from '@tanstack/react-query'
import { fetchUsers } from 'app/services/UserService'
import { styles } from './pokershot-home.style'
import { CashComponentSection } from './cash-section/cash-section'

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
  const { data: users, isLoading, isError, error } = useQuery<GetUserResult>({
    queryKey: ['users'],
    queryFn: fetchUsers
  })

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading users...</Text>
      </View>
    )
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text>Error: {error.message}</Text>
      </View>
    )
  }

  const userDetails = {
    profilePicture: getImage('avatar_1'),
    username: 'John Doe',
    skillScore: 1500,
    rank: '123',
    backgroundImage: getImage('profile_bg')
  }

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

  return (
    <View style={styles.container}>
      <FlatList data={HomeComponentMappings} renderItem={renderComponent} keyExtractor={(item, index) => `${item.type}_${index}`} stickyHeaderIndices={[1]} />

    </View>
  )
}
