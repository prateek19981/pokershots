// import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react'
// import { View } from 'react-native'

// import { SHOTS_GAME_STATS_GAME_TYPE } from '@services'

// import { PokerModalUserInfoUtils } from '../../../poker-tables/poker-modals/poker-modal-user-info/poker-modal-user-info.utils'
// import { AofStats, IAofStatsRef } from '../aof-poker-stats/aof-poker-stats'
// import { IRingStatsRef, RingStats } from '../game-poker-stats/game-poker-stats'

// import { StatsFilters } from '../stats-filters/stats-filters'
// import { styles } from './game-stats.styles'
// import { useGameStatsFiltersStore } from 'app/store/game-stats-filter-store'

// interface IGameStatsProps {
//   userId: number
//   shotsGameType: SHOTS_GAME_STATS_GAME_TYPE
// }

// const GameStatsComponent: React.FunctionComponent<IGameStatsProps> = ({ userId, shotsGameType }) => {

//   const {
//     gameStatsFilters,
//     miniGameTypeFilters,
//     fantasyGroupIdFilters,
//     selectedStatsFilter,
//     selectedMiniGameTypeFilter,
//     selectedFantasyGroupIdFilter,
//     setSelectedStatsFilter,
//     setSelectedMiniGameTypeFilter,
//     setSelectedFantasyGroupIdFilter
//   } = useGameStatsFiltersStore()

//   const ringStatsRef = useRef<IRingStatsRef>(null)
//   const aofStatsRef = useRef<IAofStatsRef>(null)
//   const ofpStatsRef = useRef<IOFPStatsRef>(null)

//   const getGameStats = useCallback(
//     async (period = selectedStatsFilter.value, miniGameTypeId = selectedMiniGameTypeFilter.value) => {
//       const userStatsData = await PokerModalUserInfoUtils.getShotsGameStats(
//         [userId],
//         [miniGameTypeId],
//         shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.TOURNAMENT,
//         false,
//         shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD,
//         period
//       )
//       if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD) {
//         aofStatsRef.current?.setStatsData(userStatsData)
//       } else {
//         ringStatsRef.current?.setStatsData(userStatsData)
//       }
//     },
//     [userId, shotsGameType, selectedStatsFilter, selectedMiniGameTypeFilter]
//   )

//   const getOFPGameStats = useCallback(
//     async (period = selectedStatsFilter.value, fantasyGroupId = selectedFantasyGroupIdFilter.value) => {
//       const userOFPStatsData = await PokerModalUserInfoUtils.getShotsOFPGameStats([userId], [fantasyGroupId], period)
//       ofpStatsRef.current?.setOFPStatsData(userOFPStatsData)
//     },
//     [userId, selectedStatsFilter, selectedFantasyGroupIdFilter]
//   )

//   const Stats = useMemo(() => {
//     if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD) {
//       return <AofStats ref={aofStatsRef}  />
//     } else if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP) {
//       return <OFPStats ref={ofpStatsRef} />
//     } else {
//       return <RingStats ref={ringStatsRef}  />
//     }
//   }, [shotsGameType])

//   useEffect(() => {
//     if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP) {
//       getOFPGameStats()
//     } else {
//       getGameStats()
//     }
//   }, [shotsGameType, userId, selectedStatsFilter, selectedMiniGameTypeFilter, selectedFantasyGroupIdFilter])

//   return (
//     <View style={styles.Container}>
//       <StatsFilters
//         gameStatsFilters={gameStatsFilters.filters}
//         gameStatsGameTypeFilters={
//           shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP
//             ? fantasyGroupIdFilters.filters
//             : miniGameTypeFilters.filters
//         }
//         getStats={shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP ? getOFPGameStats : getGameStats}
//         selectedFilter={selectedStatsFilter}
//         setSelectedFilter={setSelectedStatsFilter}
//         selectedGameTypeFilter={
//           shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP
//             ? selectedFantasyGroupIdFilter
//             : selectedMiniGameTypeFilter
//         }
//         setSelectedGameTypeFilter={
//           shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP
//             ? setSelectedFantasyGroupIdFilter
//             : setSelectedMiniGameTypeFilter
//         }
//       />
//       <View style={styles.Wrapper}>{Stats}</View>
//     </View>
//   )
// }

// export const GameStats = memo(GameStatsComponent)
