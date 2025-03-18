import { SVGS } from '@poker-shots/assets'
import classes from './overview-header.module.css'
import { TriangleView } from '../profile-header'
export const OverViewHeader = (props) => {
  const {profilePicture, skillScore, skillScoreRank, username, scoreDiff, rankDiff} = props.userDetails
  return <div className={classes.headerContainer}>
    <div id="left" style={{fontFamily: 'Inter'}}className={classes.left}>
      <div className={classes.poy}>
        <div className={classes.poyTitle}>POY POINTS: <span className={classes.Value}>{skillScore}</span> <TriangleView changeValue={scoreDiff} /></div>

      </div>
      <div className={classes.rank}>
        <div className={classes.rankTitle}>RANK: <span className={classes.Value}>{skillScoreRank}</span> <TriangleView changeValue={rankDiff} /></div>
      </div>

    </div>
    <div id="right" className={classes.right}>
      <div id="img">
        <img src={profilePicture.uri} width={28} height={28}/>
      </div>
      <div className={classes.rightTitle}>{username}</div>

    </div>
  </div>}
