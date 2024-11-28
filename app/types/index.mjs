const CustomTypes = {
  /* cash-games types */
  COIN_TYPE: 'readonly',
  CashGameGroupType: 'readonly',
  CashGameTableType: 'readonly',
  OFPGameTableType: 'readonly',

  /* common types */
  AnyType: 'readonly',
  AnyTypeOptional: 'readonly',
  ObjectType: 'readonly',
  ObjectTypeNumber: 'readonly',
  ObjectTypeString: 'readonly',
  ObjectTypeBoolean: 'readonly',
  FunctionType: 'readonly',
  FunctionTypeNumber: 'readonly',
  FunctionTypeString: 'readonly',
  FunctionTypeObject: 'readonly',
  ObjectTypeWithFunction: 'readonly',
  CustomImageSourceType: 'readonly',
  CommonDeviceParamsInterface: 'readonly',
  APIRequest: 'readonly',
  APIResponseAttributes: 'readonly',
  APIResponse: 'readonly',

  /* leaderboard types */
  LeaderboardDataType: 'readonly',
  LeaderboardUserType: 'readonly',
  LeaderboardEventDataType: 'readonly',

  /* navigation types */
  TabItemType: 'readonly',
  ExtraParamsType: 'readonly',
  RedirectionParamsType: 'readonly',
  DeeplinkNavigationDataType: 'readonly',
  NavigationType: 'readonly',
  TextStyleType: 'readonly',
  ViewStyleType: 'readonly',
  SectionRedirectionType: 'readonly',
  HomeSectionType: 'readonly',
  RouteParamsType: 'readonly',

  /* open table types */
  OpenTableType: 'readonly',

  /* ofc types */
  OpenFaceItemType: 'readonly',
  OFCGameGroupType: 'readonly',

  /* tourney types */
  TourneyType: 'readonly',
  TourneyStatusType: 'readonly',

  /* personalised-targets types */
  PRIZE_TYPES: 'readonly',
  MilestonePrizesType: 'readonly',
  MilestoneType: 'readonly',
  ActiveTargetDataType: 'readonly',
  HomeScreenTileDataType: 'readonly',

  /* pub-sub types */
  PubSubEventCallbackType: 'readonly',

  /* toaster types */
  SnackbarOptions: 'readonly',

  /* clevertap types */
  CTUserSegment: 'readonly',

  // styles types
  ColorsType: 'readonly'
}

const GlobalTypes = {
  requestAnimationFrame: 'readonly',

  /* node types */
  BufferEncoding: 'readonly',
  Timeout: 'readonly'
}

export const Types = {
  ...GlobalTypes,
  ...CustomTypes
}
