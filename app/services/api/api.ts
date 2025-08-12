import { GetPreflopModalData } from '../api-invokes/get-preflop-modal-data'
import { GetFAQnGlossary } from '../api-invokes/get-faq-glossary'
import { GetOpponentOverallStats } from '../api-invokes/get-opponent-overall-stats'
import { GetOpponentStats } from '../api-invokes/get-opponent-stats'
import { APIResult, TransformResponseType, UserInfoResponse } from '@poker-shots/types'
import { GetUser } from '../api-invokes/get-user'
import { GetCashgameSessions } from '../api-invokes/get-cashgame-sessions'
import { GetPokerShotSummary } from '../api-invokes/get-pokershot-summary'
import { GetTopHands } from '../api-invokes/get-top-hands'
import { GetHandsList } from '../api-invokes/get-hand-list'
export * from '@baazi-games/js-api-services'
import { GetTournamentData } from '../api-invokes/get-tournament-data'
import { GetSearchQueryResult } from '../api-invokes/get-search-results'
import { GetPerformanceBySession } from '../api-invokes/get-performance-by-session'
import { GetPerformanceByDevice } from '../api-invokes/get-performance-by-device'
import { GetPerformanceByTime } from '../api-invokes/get-performance-by-time'
import { GetPerformanceByNumOfOpponents } from '../api-invokes/get-performance-by-num-of-opponents'
import { GetHandHistory } from '../api-invokes/get-hand-history'
import { GetReplayerInfo } from '../api-invokes/get-replayer-info'
import { GetAskBaaziChatResponse } from '../api-invokes/get-ask-baazi-chat-response'
import { GetHandInfoDetails } from '../api-invokes/hand-info-details'
import { GetUserTags } from '../api-invokes/get-user-tags'
import { EditUserTag } from '../api-invokes/edit-user-tag'
import { DeleteUserTag } from '../api-invokes/delete-user-tag'
import { ReorderUserTags } from '../api-invokes/reorder-user-tag'
import { CreateUpdateUserTag } from '../api-invokes/create-update-user-tag'
import { GetStats } from '../api-invokes/get-stats'
import { GetOFPStats } from '../api-invokes/get-ofp-stats'
import { GetTournamentOverview } from '../api-invokes/get-tournament-overview'
import { GetTournamentSessions } from '../api-invokes/get-tournament-sessions'
import { GetTournamentHandDetails } from '../api-invokes/get-tournament-hand-details'
import { GetProfitLoss } from '../api-invokes/get-profit-loss'
import { GetOddsPercentage } from '../api-invokes/get-odds-percentage'
import { GetAnalyzedTaggedHandsFilters } from '../api-invokes/get-analyzed-tagged-hands-filters'
import { GetAnalyzedTaggedHands } from '../api-invokes/get-analyzed-tagged-hands'
import { GetProfitLossTournaments } from '../api-invokes/get-profit-loss-tournaments'
import { GetBottomSheetAnalyzedHandsList } from '../api-invokes/get-bottom-sheet-hands-list'
import { GetSenseiHistory } from '../api-invokes/get-sensei-history'

/**
 * Manages all requests to the API.
 */
export class Api {
  /**
   * Get the users' data
   */
  static getUserInfo(payload, transformResponse?: TransformResponseType): Promise<UserInfoResponse> {
    return new GetUser().invoke(payload, transformResponse)
  }

  static getPokerShotSummary(payload): Promise<APIResult> {
    return new GetPokerShotSummary().invoke(payload)
  }

  static getFAQnGlossary(payload): Promise<APIResult> {
    return new GetFAQnGlossary().invoke(payload)
  }

  static getPreflopModalData(payload, transformResponse?: TransformResponseType): Promise<APIResult> {
    return new GetPreflopModalData().invoke(payload, transformResponse)
  }

  static getCashgameSessions(payload): Promise<APIResult> {
    return new GetCashgameSessions().invoke(payload)
  }

  static getOpponentStats(payload): Promise<APIResult> {
    return new GetOpponentStats().invoke(payload)
  }

  static getOpponentOverallStats(payload): Promise<APIResult> {
    return new GetOpponentOverallStats().invoke(payload)
  }

  static getPerformanceBySession(payload): Promise<APIResult> {
    return new GetPerformanceBySession().invoke(payload)
  }

  static getTopHands(payload): Promise<APIResult> {
    return new GetTopHands().invoke(payload)
  }

  static getProfitLoss(payload): Promise<APIResult> {
    return new GetProfitLoss().invoke(payload)
  }

  static getProfitLossTournaments(payload): Promise<APIResult> {
    return new GetProfitLossTournaments().invoke(payload)
  }

  static getHandsList(payload): Promise<APIResult> {
    return new GetHandsList().invoke(payload)
  }

  static getHandInfoDetails(payload): Promise<APIResult> {
    return new GetHandInfoDetails().invoke(payload)
  }

  static getTournamentData(payload): Promise<APIResult> {
    return new GetTournamentData().invoke(payload)
  }

  static getSearchResult(payload): Promise<APIResult> {
    return new GetSearchQueryResult().invoke(payload)
  }
  static getPerformanceByDevice(payload): Promise<APIResult> {
    return new GetPerformanceByDevice().invoke(payload)
  }

  static getPerformanceByTime(payload): Promise<APIResult> {
    return new GetPerformanceByTime().invoke(payload)
  }

  static getPerformanceByNumOfOpponents(payload): Promise<APIResult> {
    return new GetPerformanceByNumOfOpponents().invoke(payload)
  }

  static getHandHistory(payload): Promise<APIResult> {
    return new GetHandHistory().invoke(payload)
  }

  static getReplayerInfo(payload): Promise<APIResult> {
    return new GetReplayerInfo().invoke(payload)
  }
  static getAskBaaziChatResponse(payload): Promise<APIResult> {
    return new GetAskBaaziChatResponse().invoke(payload)
  }

  static createUpdateUserTag(payload): Promise<APIResult> {
    return new CreateUpdateUserTag().invoke(payload)
  }

  static getUserTags(payload): Promise<APIResult> {
    return new GetUserTags().invoke(payload)
  }

  static editUserTag(payload): Promise<APIResult> {
    return new EditUserTag().invoke(payload)
  }

  static deleteUserTag(payload): Promise<APIResult> {
    return new DeleteUserTag().invoke(payload)
  }

  static reorderUserTags(payload): Promise<APIResult> {
    return new ReorderUserTags().invoke(payload)
  }

  static getStats(payload): Promise<APIResult> {
    return new GetStats().invoke(payload)
  }

  static getOFPStats(payload): Promise<APIResult> {
    return new GetOFPStats().invoke(payload)
  }

  static getTournamentOverview(payload, transformResponse?: TransformResponseType): Promise<APIResult> {
    return new GetTournamentOverview().invoke(payload, transformResponse)
  }

  static getTournamentSessions(payload): Promise<APIResult> {
    return new GetTournamentSessions().invoke(payload)
  }

  static getTournamentHandDetails(payload): Promise<APIResult> {
    return new GetTournamentHandDetails().invoke(payload)
  }
  static getOddsPercentage(payload): Promise<APIResult> {
    return new GetOddsPercentage().invoke(payload)
  }

  static getAnalyzedTaggedHandsFilters(payload): Promise<APIResult> {
    return new GetAnalyzedTaggedHandsFilters().invoke(payload)
  }

  static getAnalyzedTaggedHands(payload): Promise<APIResult> {
    return new GetAnalyzedTaggedHands().invoke(payload)
  }

  static getBottomSheetAnalyzedHandsList(payload): Promise<APIResult> {
    return new GetBottomSheetAnalyzedHandsList().invoke(payload)
  }

  static getSenseiHistory(payload): Promise<APIResult> {
    return new GetSenseiHistory().invoke(payload)
  }
}
