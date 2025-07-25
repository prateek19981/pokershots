export const KEYS = {
  NO_OF_TOURNAMENTS: 'no_of_tournaments',
  TOURNAMENT_WON: 'tournament_won',
  TOTAL_CASHES: 'total_cashes',
  ITM: 'itm',
  ROI: 'roi',
  FT_FINISH: 'ft_finish',
  SESSION_PLAYED: 'session_played',
  TOP_HAND: 'top_hand',
  HANDS_PLAYED: 'hands_played',
  WIN_RATE: 'win_rate',
  EV_WIN_RATE: 'ev_win_rate'
}

export const KEY_VS_MESSAGE = {
  [KEYS.NO_OF_TOURNAMENTS]: 'Total number of tournaments you played during the selected time period',
  [KEYS.TOURNAMENT_WON]: 'Number of tournaments you finished in first place during the selected time period',
  [KEYS.TOTAL_CASHES]: 'Total amount of payouts across all the tournaments you played during the selected time period',
  [KEYS.ITM]: 'Percentage of tournaments where you finished "In The Money" (i.e., earned a prize)',
  [KEYS.ROI]: 'Return on Investment percentage: (Profit ÷ Buy-ins) × 100. Negative ROI indicates a net loss',
  [KEYS.FT_FINISH]:
    'Percentage of tournaments where you made it to the Final Table (usually Top 6-9 players depending upon table seated capacity of the tournament)',
  [KEYS.SESSION_PLAYED]: 'Total number of cash game sessions you played during the selected time period',
  [KEYS.TOP_HAND]:
    'Your hole cards that made the strongest hand this week and the number of big blinds (BB) won/lost with it. Though unlikely, it is possible that you lose on a strong hand (your opponent had an even stronger hand)',
  [KEYS.HANDS_PLAYED]: 'Total number of individual hands you played across all sessions during the selected time period',
  [KEYS.WIN_RATE]: 'Your net winnings per 100 hands played, measured in big blinds (BB). A higher win rate means more profitable sessions',
  [KEYS.EV_WIN_RATE]:
    'EV win rate in poker measures a player expected profit based on the quality of decisions over a large sample regardless of the short-term luck. It reflects what a player should win on average if similar situations were to occur repeatedly. For example, if you go all-in with AA vs KK (81.9% equity) and lose, your actual result is -100bb, but your EV result is +81.9bb. Over time, consistently making +EV plays will lead your EV win rate (in bb/100 or chips/hand) to reflect your actual skill.'
}
