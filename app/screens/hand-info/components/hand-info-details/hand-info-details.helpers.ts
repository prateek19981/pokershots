import { getImage } from '@poker-shots/assets'

export const getRitIcon = (rit) => {
  if (+rit === 1) {
    return getImage('rit_1')
  }
  if (+rit === 2) {
    return getImage('rit_2')
  }
}
