import { AppConfig } from '@poker-shots/services'
import { IFilterDetails } from './preflop-range.props'

export const getPreflopPayload = (filterDetails: IFilterDetails) => {
  const { filterBottom, filterMid, filterTop } = filterDetails
  let filter = 'ALL'
  let first_card = ''
  let second_card = ''
  const card_type = 's'
  if (filterTop) {
    filter = 'TOP_20'
    first_card = 'A'
    second_card = 'K'
  }
  if (filterMid) {
    filter = 'MID_20_50'
    first_card = 'K'
    second_card = '7'
  }
  if (filterBottom) {
    filter = 'BOTTOM_50'
    first_card = 'J'
    second_card = '3'
  }

  const payload = {
    user_id: AppConfig.userId,
    first_card,
    second_card,
    filter,
    card_type
  }

  return payload
}

export const getHeadingText = (filterDetails: IFilterDetails) => {
  const { filterTop, filterMid, filterBottom } = filterDetails
  let headingText = ''
  if (filterTop) {
    headingText = 'Top 20%'
  }
  if (filterMid) {
    headingText = 'Mid 20-50%'
  }
  if (filterBottom) {
    headingText = 'Bottom 50%'
  }
  return headingText
}