import { SVGS } from '@poker-shots/assets'
import classes from './overview-header.module.css'
import { TriangleView } from '../profile-header'
import {HEADER} from './overview-header.constants'
import { openCareerPageForWeb } from '@poker-shots/utils'
export const OverViewHeader = (props) => {
  const {userDetails} = props
  const {profilePicture, skillScore, skillScoreRank, username, scoreDiff, rankDiff} = userDetails
  return <div className={classes.headerContainer}>
    <div id="left" style={{fontFamily: 'Inter'}}className={classes.left} onClick={openCareerPageForWeb}>
      <div className={classes.poy}>
        <div className={classes.poyTitle}>{HEADER.POY_POINTS}<span className={classes.Value}>{skillScore}</span> <TriangleView changeValue={scoreDiff} /></div>

      </div>
      <div className={classes.rank}>
        <div className={classes.rankTitle}>{HEADER.RANK} <span className={classes.Value}>{skillScoreRank}</span> <TriangleView changeValue={rankDiff} /></div>
        <div className={classes.arrowContainer}>
          <SVGS.HeaderRightIcon height={16} width={16}/>
        </div>
      </div>

    </div>
    <div id="right" className={classes.right}>
      <div id="img">
        <img src={profilePicture.uri} width={28} height={28}/>
      </div>
      <span className={classes.rightTitle}>{username}</span>

    </div>
  </div>}
