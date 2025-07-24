import { getImage } from '@poker-shots/assets'

export const getRitIcon = (rit) => (rit === '1' ? getImage('rit_1') : getImage('rit_2'))
