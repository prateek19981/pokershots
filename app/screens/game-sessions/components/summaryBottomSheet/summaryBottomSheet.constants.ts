export const CASH_GAMES_SUMMARY_CONFIG = [
  {
    title: 'Sessions Played',
    description: 'Total number of cash game sessions you played during the selected time period'
  },
  {
    title: 'Hands Played',
    description: 'Total number of individual hands you played across all sessions during the selected time period'
  },
  {
    title: 'EV Win Rate',
    description:
      'EV win rate in poker measures a player expected profit based on the quality of decisions over a large sample regardless of the short-term luck. It reflects what a player should win on average if similar situations were to occur repeatedly.For example, if you go all-in with AA vs KK (81.9% equity) and lose, your actual result is -100bb, but your EV result is +81.9bb. Over time, consistently making +EV plays will lead your EV win rate (in bb/100 or chips/hand) to reflect your actual skill.'
  },
  {
    title: 'Win Rate',
    description: 'Your net winnings per 100 hands played, measured in big blinds (BB). A higher win rate means more profitable sessions'
  }
]

export const TOURNAMENTS_SUMMARY_CONFIG = [
  {
    title: 'No. of Tournaments',
    description: 'Total number of tournaments you played during the selected time period'
  },
  {
    title: 'Tournaments Won',
    description: 'Number of tournaments you finished in first place during the selected time period'
  },
  {
    title: 'Total Cashes',
    description: 'Total amount of payouts across all the tournaments you played during the selected time period'
  },
  {
    title: 'ITM(%)',
    description: 'Percentage of tournaments where you finished "In The Money" (i.e., earned a prize)'
  },
  {
    title: 'ROI(%)',
    description: 'Return on Investment percentage: (Profit ÷ Buy-ins) × 100. Negative ROI indicates a net loss'
  },
  {
    title: 'FT Finish(%)',
    description:
      'Percentage of tournaments where you made it to the Final Table (usually Top 6-9 players depending upon table seated capacity of the tournament)'
  }
]
