import React from 'react'
import { View} from 'react-native'
import { styles } from './hand-info.styles'
import { LoaderView, TagsDetailsItem } from '@poker-shots/components'
import { HandInfoNavigator } from '../../navigation/hand-info-navigator'
import { Api, AppConfig } from '@poker-shots/services'
import { useQuery } from '@tanstack/react-query'
import { HandInfoDetailsResponse } from '../../types/hand-info-details.type'

interface IHandInfo {
  route?: {
    params: {
      handData?: any
    }
  }
  info?: {
    handData?: any
  }
}

export const HandInfo: React.FC<IHandInfo> = (props) => {

  const {route = null, info = null} = props
  const { handData} = route?.params || info || {}

  const fetchHandInfoDetails = async (): Promise<HandInfoDetailsResponse> => {
    const result = await Api.getHandInfoDetails({
      hand_id: handData?.handId,
      user_id: AppConfig?.userId,
      big_blind: handData?.bigBlind
    })
    return result?.msg as HandInfoDetailsResponse
  }

  const { data, isLoading, isError } = useQuery<HandInfoDetailsResponse>({
    queryKey: [`hand-info-details-${handData?.handId}`],
    queryFn: fetchHandInfoDetails
  })

  const tagsDetails: Array<TagsDetailsItem> = data?.[0]?.user_tag || []

  if (isLoading) {
    return <LoaderView />
  }

  return (
    <View style={styles.Container}>
      <HandInfoNavigator tagsDetails={tagsDetails} handInfoDetails={data?.[0]} />
    </View>
  )
}
