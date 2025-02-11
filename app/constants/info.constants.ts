const SECTIONS = {
  NO_OF_OPPONENTS: 'numOfOpponents',
  TIME_OF_DAY: 'timeOfDay',
  SESSION_LENGTH: 'sessionLength',
  MOBILE_VS_DESKTOP: 'deviceComparison'
}

export const SECTIONS_VS_INFO = {
  [SECTIONS.NO_OF_OPPONENTS]: 'This is to measure your win rate, winning sessions and winnings for different number of opponents in all the sessions played since 1st Jan 2023.',
  [SECTIONS.TIME_OF_DAY]: 'This is to measure your win rate, winning sessions and winnings hands for sessions played across different time zones of the day. Data is from 1st Jan 2023.',
  [SECTIONS.SESSION_LENGTH]: 'This is to measure your win rate, winning sessions and winnings hands based on session length of all sessions played since 1st Jan 2023.',
  [SECTIONS.MOBILE_VS_DESKTOP]: 'This is to measure your win rate, winning sessions and winnings hands for sessions played on Mobile app against the sessions played on Desktop. Data is from 27th July 2023.'
}