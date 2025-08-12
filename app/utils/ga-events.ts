import { Platform } from 'react-native'
import { AppConfig } from '../services/app-initialization'

export const createGAEvent = (eventName: string, eventParams: any) => {
  const gaEventData = {
    type: 'GA_EVENT',
    eventName,
    eventParams: {
      ...eventParams,
      timestamp: new Date().toISOString(),
      platform: Platform.OS
    }
  }

  // console.log('Ga events has been triggered', gaEventData)

  if (Platform.OS === 'web') {
    window.parent?.postMessage(gaEventData)
  } else {
    AppConfig.onMessage?.(gaEventData)
  }
}

// Common event names
export const GA_EVENT_NAMES = {
  ACCORDION_CLICKED: 'ps_accordion_clicked',
  ADD_COMMUNITY_CARD_CLICKED: 'ps_add_comunity_card',
  ADD_PLAYER_CARD_CLICKED: 'ps_add_player_card',
  ASK_BAAZI_BUTTON_CLICKED: 'ps_ask_baazi_button_clicked',
  BB_RS_TOGGLE_CLICKED: 'bb_rs_toggle_clicked',
  BOOKMARK_HAND_BUTTON_CLICKED: 'ps_bookmark_hand_button_clicked',
  BOTTOM_NAVIGATION_ITEM_CLICKED: 'ps_bottom_navigation_clicked',
  BUTTON_CLICKED: 'ps_button_clicked',
  CARD_CLICKED: 'ps_card_clicked',
  CASH_GAMES_TOURNAMENT_TAB: 'ps_cash_games_tournament_tab',
  CUSTOM_DATE_CLICKED: 'ps_custom_date_clicked',
  EDIT_REORDER_BUTTON_CLICKED: 'ps_edit_reorder_button_clicked',
  EV_CHART_SHOW_CLICKED: 'ev_chart_show_clicked',
  EXPAND_EV_CHART_BUTTON_CLICKED: 'ps_expand_ev_chart',
  FAQ_TAB_CLICKED: 'ps_faqs_tab_clicked',
  FILTER_BUTTON_CLICKED: 'ps_filter_button_clicked',
  HAND_CARD_CLICKED: 'ps_hand_card_clicked',
  HAND_ID_COPY_CLICKED: 'ps_hand_id_copy_clicked',
  HAND_ID_INFO_TAB_CLICKED: 'ps_hand_id_info_tab_clicked',
  PLAYER_CARD_CLICKED: 'ps_player_card',
  RESET_BUTTON_CLICKED: 'ps_reset_button_clicked',
  SESSION_CARD_CLICKED: 'ps_session_card_clicked',
  SIDEBAR_ITEM_CLICKED: 'ps_sidebar_item_clicked',
  SIDEBAR_SUBMENU_ITEM_CLICKED: 'ps_sidebar_submenu_item_clicked',
  SORT_BUTTON_CLICKED: 'ps_sort_button_clicked',
  SORT_ITEM_SELECTED: 'ps_sort_item_selected',
  TAB_CLICKED: 'ps_tab_clicked',
  TOOLTIP_CLICKED: 'ps_tooltip_clicked',
  WEEK_MONTH_TOGGLE_CLICKED: 'ps_week_month_toggle',
  WINNER_LOOSER_TOGGLE_CLICKED: 'ps_winner_looser_toggle',
  SENSEI_BUTTON_CLICKED: 'ps_sensei_button_clicked',
  SENSEI_OPTION_SELECTED: 'ps_sensei_option_selected',
  SENSEI_TAG_CLICKED: 'ps_sensei_tag_clicked',
  SENSEI_HANDID_CLICKED: 'ps_sensei_handId_clciked',
  POKERSHOT_APP_LOADED: 'ps_pokerShot_app_loaded',
  POKERSHOT_APP_UNLOADED: 'ps_pokerShot_app_unloaded',
  SENSEI_HISTORY_CLICKED: 'ps_sensei_history_clicked',
  SENSEI_HISTORY_ITEM_CLICKED: 'ps_sensei_history_item_clicked',
  ASK_ME_ANYTHING_SEND_CLICKED: 'ps_ask_me_anything_send_clicked',
  SENSEI_SCROLL_TOP_CLICKED: 'ps_sensei_scroll_top_clicked'
} as const

// Common screen names
export const GA_SCREEN_NAMES = {
  ANALYSE_TAGGED_HANDS: 'Analyse Tagged Hands',
  CASH_GAME_SESSION_DETAILS: 'CashGame Session Details',
  CASH_GAME: 'CashGame',
  DATE_SELECTION: 'DateSelection',
  EV_CHART: 'EV Chart',
  FAQ: "FAQ's",
  INSIGHTS: 'Insights',
  ODDS_CALCULATOR: 'Odds Calculator',
  OPPONENTS_GAME_CAREER: 'Opponents Game Career',
  OPPONENTS: 'Opponents',
  OVERVIEW: 'Overview',
  PERFORMANCE_ANALYSIS: 'Performance Analysis',
  PREFLOP_RANGE: 'Preflop Ranges',
  SEARCH_OPPONENTS: 'Search Opponents',
  TOURNAMENTS_SESSION_DETAILS: 'Tournaments Session Details',
  TOURNAMENTS: 'Tournaments',
  MY_HANDS: 'My Hands',
  RIVAL_HANDS: 'Rival Hands'
} as const

export const GA_FILTER_NAME = {
  ALL_IN_EXPECTED_VALUE: 'all_in_expected_value',
  ANALYSE_TAGGED_HANDS_FILTER: 'analyse_tagged_hands_filter',
  BB_RS_TOGGLE: 'bb_rs_toggle',
  CASH_GAMES_TOURNAMENT_TAB: 'cash_games_tournament_tab',
  EV_CHART_SHOW: 'ev_chart_show',
  GAME_TYPE_FILTER: 'Game_Type_filter',
  MINI_GAME_TYPE_FILTER: 'Mini_Game_Type_filter',
  OPPONENTS_CAREER_TAB: 'opponents_career_tab',
  PERIOD: 'period',
  PREFLOP_RANGE_MODAL: 'preflop_range_modal',
  PREFLOP_RANGE: 'preflop_range',
  PROFIT_LOSS_FILTER: 'ps_profit_loss_filter',
  WEEK_MONTH_TOGGLE: 'week_month_toggle',
  WINNER_LOOSER_TOGGLE: 'winner_looser_toggle',
  YOUR_OPPONENT_CARD: 'your_opponent_card'
}
