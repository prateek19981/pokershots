const GAME_TYPES = {
  SPLASH: 'splash',
  RIT_1: 'rit_1',
  RIT_2: 'rit_2',
  EV_CASHOUT: 'evchop',
  BOMB_POT: 'bombpot',
  SPLASH_DISABLED: 'splash_disabled',
  RIT_1_DISABLED: 'rit_1_disabled',
  RIT_2_DISABLED: 'rit_2_disabled',
  EV_CASHOUT_DISABLED: 'evchop_disabled',
  BOMB_POT_DISABLED: 'bombpot_disabled'
}

export const GAME_TYPE_VS_IMAGE = {
  [GAME_TYPES.BOMB_POT]: 'bomb_icon',
  [GAME_TYPES.EV_CASHOUT]: 'ev_cashout',
  [GAME_TYPES.RIT_1]: 'rit_1',
  [GAME_TYPES.RIT_2]: 'rit_2',
  [GAME_TYPES.SPLASH]: 'splash',
  [GAME_TYPES.SPLASH_DISABLED]: 'splash_disabled',
  [GAME_TYPES.RIT_1_DISABLED]: 'rit_1_disabled',
  [GAME_TYPES.RIT_2_DISABLED]: 'rit_2_disabled',
  [GAME_TYPES.EV_CASHOUT_DISABLED]: 'ev_cashout_disabled',
  [GAME_TYPES.BOMB_POT_DISABLED]: 'bomb_icon_disabled'
}

export const GAME_TYPE_LIST = [
  GAME_TYPES.BOMB_POT,
  GAME_TYPES.SPLASH,
  GAME_TYPES.EV_CASHOUT,
  GAME_TYPES.RIT_1,
  GAME_TYPES.RIT_2
]