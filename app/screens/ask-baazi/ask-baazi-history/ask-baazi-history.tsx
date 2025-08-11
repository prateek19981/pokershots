import { ChatBotHeader, CustomFlashList, ScreenHeader } from '@poker-shots/components'
import { useInfiniteQuery } from '@tanstack/react-query'
import React from 'react'
import { View } from 'react-native'
import AskBaaziHistoryItem from './ask-baazi-history-item'
import { styles } from './ask-baazi-history.styles'
import HistoryBottomSheet from '../components/history-list/history-bottomsheet'
import { useSenseiHistoryStore } from '../../../store/sensei-history-store'
import { Device } from '@poker-shots/utils'
import { Api, AppConfig } from '@poker-shots/services'

export const AskBaaziHistory = () => {
  const { expandHistory, setExpandHistory } = useSenseiHistoryStore()

  const fetchSenseiHistory = async (): Promise<any> => {
    const result = await Api.getSenseiHistory({
      user_id: AppConfig.userId
    })
    return {
      chatHistory: result?.msg?.chatHistory,
      nextPage: result?.msg?.lastEvaluatedKey
    }
  }

  const {
    data: senseiHistory,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useInfiniteQuery<any>({
    queryKey: ['ask-baazi-history'],
    queryFn: fetchSenseiHistory,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: { userId: AppConfig.userId },
    cacheTime: 0, // Don't cache
    staleTime: 0, // Always stale
    refetchOnMount: true // Refetch on mount
  })

  return (
    <>
      <View style={styles.Container}>
        {Device.isWeb ? <ChatBotHeader title={'Sensei History'} /> : <ScreenHeader title={'Sensei History'} />}
        <View style={styles.HistoryContainer}>
          <CustomFlashList
            data={senseiHistory?.pages?.[0]?.chatHistory}
            renderItem={({ item }) => <AskBaaziHistoryItem data={item} />}
            keyExtractor={(_, index) => index.toString()}
          />
        </View>
      </View>
      {<HistoryBottomSheet visible={expandHistory} onClose={() => setExpandHistory(false)} />}
    </>
  )
}
