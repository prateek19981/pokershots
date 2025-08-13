export enum PREFLOP_IMAGES {
  PREFLOP_MOBILE_STEP_1 = 'preflop_mobile_step_1',
  PREFLOP_MOBILE_STEP_2 = 'preflop_mobile_step_2',
  PREFLOP_MOBILE_STEP_3 = 'preflop_mobile_step_3',
  PREFLOP_WEB = 'preflop_web'
}

export const PREFLOP_IMAGE_CAROUSEL_DATA = [
  {
    id: 'step-1',
    image: PREFLOP_IMAGES.PREFLOP_MOBILE_STEP_1
  },
  {
    id: 'step-2',
    image: PREFLOP_IMAGES.PREFLOP_MOBILE_STEP_2
  },
  {
    id: 'step-3',
    image: PREFLOP_IMAGES.PREFLOP_MOBILE_STEP_3
  }
]

export const PREFLOP_IMAGE_CAROUSEL_DATA_DUPLICATE = [
  {
    id: 'step-1',
    image: PREFLOP_IMAGES.PREFLOP_MOBILE_STEP_1
  },
  {
    id: 'step-2',
    image: PREFLOP_IMAGES.PREFLOP_MOBILE_STEP_2
  },
  {
    id: 'step-3',
    image: PREFLOP_IMAGES.PREFLOP_MOBILE_STEP_3
  }

]

export const DUMMY_ARRAY = Array.from({ length: 21 }, (_, index) => ({
  id: `step-${index}`,
  idx: index
}))

export const AUTO_SCROLL_INTERVAL = 3000
export const AUTO_SCROLL_START_DELAY = 1000