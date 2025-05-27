export const getToolTipMessage = ({ isEv, key, isTournament }) => {
  if (isEv) {
    return 'All-in EV shows how much you should win on average when all-in before the hand is complete. Currently, our EV calculation excludes rake, bomb pots, and splash pots. We are working to update this and provide a more accurate All-in EV soon.'
  }
  if (key === 'game_session' && !isTournament) {
    return 'This graph shows your profit or loss across individual sessions, helping you identify high-impact sessions and overall performance trends.You can see a max of 1000 sessions/hands.Dashed line represents avg profit per session.'
  }
  if (key === 'session_detail' && !isTournament) {
    return 'This graph provides hand-by-hand profit tracking to highlight big swings and pivotal moments.You can see a max of 1000 sessions/hands.Dashed line represents avg profit per hand.'
  }
  if (key === 'game_session' && isTournament) {
    return 'This graph visualizes profit and loss per tournament, helping you track consistency and spot outlier performances.You can see a max of 1000 tournaments.Dashed line represents avg profit per tournament.'
  }
  if (key === 'session_detail' && isTournament) {
    return 'This graph shows how your stack size changed hand-by-hand during the tournament. It helps you spot key moments where you gained or lost chips.You can see a max of 1000 hands.'
  }
}

export const getScreenHeaderLabel = ({ isEvChartData, shouldShowHandsLabel, isTournament }) => {
  if (isEvChartData) {
    return 'All-in Expected Value'
  }
  if (shouldShowHandsLabel && !isTournament) {
    return 'Session Profit Journey'
  }
  if (shouldShowHandsLabel && isTournament) {
    return 'Stack Progression'
  }
  if (!shouldShowHandsLabel && !isTournament) {
    return 'Profit across Sessions'
  }
  if (!shouldShowHandsLabel && isTournament) {
    return 'Profit across Tournaments'
  }
}