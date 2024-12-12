import React, { useRef } from 'react'
import { View, FlatList } from 'react-native'
import { MoreInfoModal, ProfileHeader, TabMenu } from '@baazi-games/poker-shots/components'
import { getImage } from 'app/assets/images'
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
