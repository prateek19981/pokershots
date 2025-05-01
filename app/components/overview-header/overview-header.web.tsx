import { SVGS } from '@poker-shots/assets'
import classes from './overview-header.module.css'
import { TriangleView } from '../profile-header'
import { HEADER } from './overview-header.constants'
import { openCareerPageForWeb } from '@poker-shots/utils'
import { View } from 'react-native'
import { fonts } from '@poker-shots/theme'
export const OverViewHeader = (props) => {
  const { userDetails } = props
  const { profilePicture, skillScore, skillScoreRank, username, scoreDiff, rankDiff } = userDetails
  return (
    <div className={classes.headerContainer}>
      <View id="left" style={[{ $$css: true, _: classes.left }, { fontFamily: fonts.regular }]} onClick={openCareerPageForWeb}>
        <div className={classes.poy}>
          <div className={classes.poyTitle}>
            {HEADER.POY_POINTS}
            <span className={classes.Value}>{skillScore}</span> <TriangleView changeValue={scoreDiff} />
          </div>
        </div>
        {/* <div className={classes.rank}>
        {/* <div className={classes.rank}>
          <div className={classes.rankTitle}>
            {HEADER.RANK} <span className={classes.Value}>{skillScoreRank}</span> <TriangleView changeValue={rankDiff} />
          </div>
        </div> */}
        <div className={classes.arrowContainer}>
          <SVGS.HeaderRightIcon height={16} width={16} />
        </div>
      </View>
      <View id="right" style={[{ $$css: true, _: classes.right }, { fontFamily: fonts.bold }]}>
      <View id="right" style={[{ $$css: true, _: classes.right }, { fontFamily: fonts.bold }]}>
        <div id="img">
          <img src={profilePicture.uri} width={32} height={32} />
          <img src={profilePicture.uri} width={32} height={32} />
        </div>
        <span className={classes.rightTitle}>{username}</span>
      </View>
    </div>
  )
}
