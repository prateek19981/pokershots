import { palette } from '../palette.ts'

/**
 * Roles for colors.  Prefer using these over the palette.  It makes it easier
 * to change things.
 *
 * The only roles we need to place in here are the ones that span through the app.
 *
 * If you have a specific use-case, like a spinner color.  It makes more sense to
 * put that in the <Spinner /> assets.
 */
export const colors = {
  /**
   * The palette is available to use, but prefer using the name.
   */
  palette,

  /**
   * A helper for making something see-thru. Use sparingly as many layers of transparency
   * can cause older Android devices to slow down due to the excessive compositing required
   * by their under-powered GPUs.
   */
  transparent: 'rgba(0, 0, 0, 0)',

  /**
   * The screen background.
   */
  background: palette.white,

  /**
   * The main tinting color.
   */

  shadowBackground: 'rgba(0, 0, 0, 0.5)',

  /**
   * The main tinting color.
   */
  primary: palette.orange,

  /**
   * The main tinting color, but darker.
   */
  primaryDarker: palette.orangeDarker,

  /**
   * A subtle color used for borders and lines.
   */
  line: palette.offWhite,

  /**
   * The default color of text in many components.
   */
  text: palette.white,

  /**
   * Secondary information.
   */
  dim: palette.lightGrey,

  /**
   * Error messages and icons.
   */
  error: palette.redFF,

  /**
   * Storybook background for Text stories, or any stories where
   * the text color is color\.text, which is white by default, and does not show
   * in Stories against the default white background
   */
  storybookDarkBg: palette.black,

  /**
   * Storybook text color for stories that display Text components against the
   * white background
   */
  storybookTextColor: palette.black,

  /**
  Custom App Colors
   */

  headerColor: palette.blue04,
  headerColorAlternate: palette.white,
  headerColorGuest: palette.blue04,
  headerTitleColor: palette.white,
  headerTitleColorAlternate: palette.black00,

  screenBackgroundColorLow: palette.greyF2,
  screenBackgroundColorHigh: palette.white,
  screenBackgroundColorGuest: palette.white,
  screenHeadingTextColor: palette.black,

  cardViewSectionHeaderLabelColor: palette.black27,
  cardViewSectionHeaderValueColor: palette.black27,
  cardViewBackgroundColor: palette.white,
  cardViewPrimaryLabelColor: palette.grey61,
  cardViewSecondaryLabelColor: palette.greyB3,
  cardViewPrimaryValueColor: palette.black,
  cardViewArrowColor: palette.greyA2,
  cardViewSeparatorColor: palette.greyF2,

  customButtonBorderColor: palette.blue04,
  customButtonTextColor: palette.blue04,

  inverseBlueWhiteColor: palette.blue67,
  inverseBlackWhiteColor: palette.black00,
  inverseWhiteBlackColor: palette.white,
  shadowColor: palette.black00,

  toolTipContainerBackgroundColor: palette.white,
  toolTipPointerColor: palette.white,
  toolTipTextColor: palette.grey3B,

  genericErrorComponentTitleColor: palette.grey61,
  genericErrorComponentInfoColor: palette.grey70,

  filterBackgroundColor: palette.transparent,
  filterInactiveBorderColor: palette.greyD2,
  filterActiveBorderColor: palette.blueC67, //palette.blue5A,
  numberOfFiltersBackgroundColor: palette.blue04,
  numberOfFiltersTextColor: palette.white,
  filtersButtonBackgroundColor: palette.transparent,
  filtersButtonActiveBackgroundColor: palette.blue2SK, //palette.greyEDF,
  filtersButtonInactiveBackgroundColor: palette.white,
  filterInactiveTextColor: palette.black2A3,
  filterActiveTextColor: palette.blue04, //palette.black2A3,
  filterCrossColor: palette.black2A3,
  filterIconColor: palette.grey70,
  filterActiveBackgroundColor: palette.blueF5,

  tabBarBackgroundColor: palette.white,
  tabBarActiveTextColor: palette.blue04,
  tabBarInactiveTextColor: palette.grey9E,
  tabBarActiveIndicatorColor: palette.blue04,
  tabBarInactiveIndicatorColor: palette.transparent,

  bottomTabNavigatorBackgroundColor: palette.white,
  bottomTabNavigatorIconColorActive: palette.blue04,
  bottomTabNavigatorIconColorInactive: palette.gray,

  tournamentSectionHeaderTextColor: palette.grey50,
  tournamentSectionHeaderIconColor: palette.gray52,

  loaderColor: palette.white,
  inverseLoaderColor: palette.black,
  paginationDotsColor: palette.black,

  scrollIndicatorColor: palette.blue04,
  scrollIndicatorBackgroundColor: palette.greyD3,

  tooltipColor: palette.blue01FF,

  pokerShotsPrimaryColor: palette.purple1F
}
