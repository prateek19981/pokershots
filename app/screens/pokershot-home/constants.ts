import { Section } from './pokershot-home.utils'

export const sections: Section[] = [
  {
    type: 'CURRENT_COMPONENT',
    label: 'CURRENT_COMPONENT'
  },
  {
    type: 'LAST_COMPONENT',
    label: 'LAST_COMPONENT'
  }
]

export type PreferredType = {
  CASH: string
  TOURNAMENT: string
}

export const PREFERRED_GAME_TYPE: PreferredType = {
  CASH: 'CASH',
  TOURNAMENT: 'TOUR'
}

export const SECTIONS = {
  CURRENT_COMPONENT: 'CURRENT_COMPONENT',
  LAST_COMPONENT: 'LAST_COMPONENT'
}

export const COMPONENTS = {
  BANNER: 'banner',
  INFO_BOX: 'info-box'
}
