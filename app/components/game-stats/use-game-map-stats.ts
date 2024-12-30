import { ShotsOFPGameStatsInterface, ShotsGameStatsInterface } from '@poker-shots/utils'
import { useCallback } from 'react'

const useMapGameStats = () => {
  const mapRatiosToKeys = useCallback((ratiosItem: Record<string, any> | undefined): ShotsGameStatsInterface | null => {
    if (!ratiosItem) return null

    return {
      vpip: ratiosItem.vpip || 0,
      pfr: ratiosItem.pfr || 0,
      wtsd: ratiosItem.wtsd || 0,
      wsd: ratiosItem.wsd || 0,
      steal: ratiosItem.steal || 0,
      checkRaise: ratiosItem.check_raise || 0,
      threeBet: ratiosItem['3bet'] || 0,
      foldToThreeBet: ratiosItem.fold_to_3bet || 0,
      cbet: ratiosItem.cbet || 0,
      foldToCbet: ratiosItem.fold_to_cbet || 0,
      allin: ratiosItem.allin || 0,
      ats: ratiosItem.ats || 0,
      fold: ratiosItem.fold || 0,
      fta: ratiosItem.fta || 0,
      timestamp: Date.now()
    }
  }, [])

  const mapOFPDataToKeys = useCallback((ofpItem: Record<string, any> | undefined): ShotsOFPGameStatsInterface | null => {
    if (!ofpItem) return null

    return {
      totalHandsPlayed: ofpItem.total_hands_played || 0,
      rph: ofpItem.rph || 0,
      fantasyTOKPercent: ofpItem.fantasy_tok_percent || 0,
      fantasyAAPercent: ofpItem.fantasy_aa_percent || 0,
      fantasyKKPercent: ofpItem.fantasy_kk_percent || 0,
      fantasyQQPercent: ofpItem.fantasy_qq_percent || 0,
      fantasyPercent: ofpItem.fantasy_percent || 0,
      refantasyPercent: ofpItem.refantasy_percent || 0,
      foulPercent: ofpItem.foul_percent || 0,
      timestamp: Date.now()
    }
  }, [])

  return {
    mapRatiosToKeys,
    mapOFPDataToKeys
  }
}

export default useMapGameStats
