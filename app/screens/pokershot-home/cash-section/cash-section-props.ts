import { Section } from '../pokershot-home.utils'

export const kConverter = (n) => {
  if (n < 1e3) return n
  if (n >= 1e3 && n < 1e5) return +(n / 1e3).toFixed(1) + 'K'
  if (n >= 1e5 && n < 1e9) return +(n / 1e6).toFixed(1) + 'M'
  if (n >= 1e9 && n < 1e12) return +(n / 1e9).toFixed(1) + 'B'
  if (n >= 1e12) return +(n / 1e12).toFixed(1) + 'T'
}

export enum TOURNAMENT_INFO_BOX {
  NO_OF_TOURNAMENT = 'No. of Tournaments',
  TOURNAMENTS_WON = 'Tournaments Won',
  TOTAL_CASHES = 'Total Cashes',
  ITM = 'ITM(%)',
  ROI = 'ROI(%)',
  FT_FINISH = 'FT Finish(%)'
}

export type CashComponentSectionProps = {
  sections: Section[]
  isTournament: boolean
}

export const CURRENT_CARD_BANNER = {
  title: 'Supreme Hand',
  subTitle: 'Won Big hand this week',
  image: 'supreme_hand'
}

export const TOURNAMENT_BANNER = {
  title: 'Best Tournament',
  subTitle: 'ITM Main Event',
  image: 'tournament_trophy'
}

export const LAST_CARD_BANNER = {
  title: 'Won Mega Splash',
  subTitle: "That's a mega win!",
  image: 'mega_splash'
}

export interface TournamentOverviewResponse {
  data: TournamentData[]
}
export interface TournamentData {
  noOfTournaments: number
  bestTournament: Record<string, any>
  tournamentWon: number | null
  totalCashes: number | null
  itmPercentage: string
  ftFinishPercentage: string
  tournamentRoi: number | null
  bestBuyInRange: string
}
