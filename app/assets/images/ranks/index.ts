import { CustomImageSource } from '@poker-shots/components'

interface ImageMapProps {
  rank: number
  imageUrl: CustomImageSource | string
}

export const imageMap: ImageMapProps[] = [
  {
    rank: 1,
    imageUrl: require('./rank-1.webp')
  },
  {
    rank: 2,
    imageUrl: require('./rank-2.webp')
  },
  {
    rank: 3,
    imageUrl: require('./rank-3.webp')
  }
]