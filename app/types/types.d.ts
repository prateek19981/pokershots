type API_TYPE_OK = 'ok'

interface User {
  profileDetails: any
  userDetails: {
    balance: number
    profileCompleteness: number
    profileUrl: string
    skillLevel: string
    skillReward: string
    userName: string
  }
}

interface BaseApiHandler {
  invoke: ((payload?: any, transformResponse?: TransformResponseType) => Promise<any>) | ((transformResponse?: TransformResponseType) => Promise<any> )
  formatRequest?: (request: any) => any
  formatResponse?: (response: any) => any
}

interface ObjectInterface {
  [key: string]: any
}
interface Response<K> {
  api_version: string
  api_code: number
  status: 'ok' | 'not-ok'
  data: K
  errCode: number
  errMessage: string
}

type APIResult = {
  kind: API_TYPE_OK
  msg: ObjectInterface
}

type GetUserResult = {
  kind: API_TYPE_OK
  user: User
}

type DefaultResult = {
  kind: API_TYPE_OK
  msg: ''
}

type AuthResult = {
  kind: API_TYPE_OK
  msg: Response<string>
}

type UserExistsResponse = {
  kind: API_TYPE_OK
  exists: false
  authType: []
}

type UserRegisterResponse = {
  kind: API_TYPE_OK
  response: ''
}

type UserRegisterRequest = commonRequestParamsType & {
  email: string
  f_auth?: string // TODO: need to be removed
  g_auth?: string // TODO: need to be removed
  mobile: string
  password: string
  signup_code: string
  username: string
  firebase_id: string
  firebase_auth: string
  fingerprint_id: string
}

enum UserLoginType {
  Username = 'username',
  Email = 'email',
  Mobile = 'mobile',
  FBAuth = 'fb_auth',
  GAuth = 'g_auth',
  GameEngine = 'game_engine'
}

type UserLoginRequest = commonRequestParamsType & {
  auth_token?: string
  firebase_id?: string
  type: UserLoginType
  uuid: string
  fingerprint_id: string
  device_type: string
}

type UserLoginResponse = {
  kind: API_TYPE_OK
  firebaseId: string
  authType: []
  authToken: string
}

enum AuthType {
  OTP = 'otp_token',
  Password = 'password'
}

type ChangePasswordRequest = {
  uuid: string
  password: string
  auth_type: AuthType
  auth_token: string
  firebase_id?: string
  fingerprint_id?: string
  os?: string
  browser_name?: string
  branch_fingerprint_id?: string
  screen_size?: string
}

type ChangePasswordResponse = {
  kind: API_TYPE_OK
  msg: any
}

type UserCredentialsResponse = {
  kind: API_TYPE_OK
  data: {
    firebaseId?: string
    emailMask?: string
    mobileMask?: string
  }
}

type TwoStepVerificationStatusResponse = {
  kind: API_TYPE_OK
  status: boolean
}

type TwoStepVerificationStatusRequest = {
  status: boolean
  otp: number
}

type DeleteAccountUserRequest = {
  otp: number
}

type DeleteAccountUserResponse = {
  status: boolean
}

type UserIdRequest = {
  user_id: string
}

type configType = 'qa' | 'prod' | 'staging'

type commonRequestParamsType = {
  app_instance_id: string
  app_type: number
} | {
  ga_client_id : string
} | {}

type getNewIdTokenFunctionType = () => Promise<string>

type getDecodedTokenFunctionType = () => Promise<{
  issuedAtTime: string
  expirationTime: string
} | ObjectType>

interface CashGamesResponse {
  list: {
    coinType: number
    gameId: number
    id: string
    listType: string
    playersCount: number
    newGameEngine: true
    [k: string]: unknown
  }[]
  onlinePlayers: number
}

interface CashTableListResponse {
  list: {
    playersCount: number
    gameId: number
    listType: string
    id: string
    serverAddress: string
    newGameEngine: true
    maxPlayersCount: number
    currentPlayersCount: number
    uniquePlayerId: number
    zoomConfigId: number
    roomId: string
    [k: string]: unknown
  }[]
}


interface OfcPromotionsDataResponse {
  totalCashReward: number
  ofcRewardEndsAt: string
  list: {
    blinds: string
    ofcPromotionCategory: string
    ofcPromotionName: string
  }[]
}

interface OfcPromotionsDetailDataResponse {
  coinBalance: number
  ofcRewardEndsAt: string
  slabsList: {
    slabNo: number
    slabEnd: number
    slabStart: number
    cashbackPercent: number
    locked: string
    hProgressPercentage: number
    vProgressPercentage: number
    availableCashback?: number
  }[]
  categoriesList: {
    ofcPromotionCategory: string
    blinds: string
  }[]
  vInitialProgress: number
  eligibleBlindsList: number[]
  activeCategories: {[key:'nano'|'micro'|'low'|'mid'|'high'|'vip']: number[]}
}

interface OfcPromotionsDetailRequestType {
  category: string
}

interface OfcPromotionsClaimRequestType {
  claim_category: string
}

interface CashierDataResponse {
  personalInformation: {
    email: string
    emailVerified: number
    mobile: number
    gender: string
    dateOfBirth: string
    firstName: string
    lastName: string
    facebookId: string
    googleId: string
    docUpdatedDate: string
    avatarImg: number
  }
  account: {
    accountHolderName: string
    accountType: string
    accountNumber: number
    ifscCode: string
    bankName: string
    branchName: string
    docUpdatedDate: string
    upi: string
    upiAccountHolderName: string
    bankStatus: string
    upiStatus: string
    defaultMethod: string
    bankUpdate: {
      accountHolderName: string
      accountNumber: number
      ifscCode: string
      bankName: string
      bankStatus: string
      createdAt: string
    }
    upiUpdate: {
      upiHolderName: string
      createdAt: string
      upi: string
      upiStatus: string
    }
  }
  kycStatus: boolean
  password: {
    status: 1
  }
  kyc: {
    activeMethod: string
    kycRemainingStep: number
  }
}

interface CoinsEnquiryFiltersListResponse {
  stakes: string[] /* Array of big blinds in sorted order */
}

interface DepositLimit {
  numberOfTransactions: string
  depositLimitAmount: string
}


interface ResponsibleGamingDataResponse {
  cashTableLimits?: {
    options: {
      value: number
      label: string
    }[]
    defaultOption: number
    updatedDate: string
    cooldownDate: string
    playerCategory: string
  }
  ofcTableLimits?: {
    options: {
      value: number
      label: number
    }[]
    defaultOption: number
    updatedDate: string
    cooldownDate: string
    playerCategory: string
  }
  pokerBreak?: {
    options: {
      value: string
      label: string
    }[]
    status: string
    updatedDate: string
    expiringOn: string
    revertAllowedAfter: string
    playerCategory: string
  }
  depositLimits?: {
    dailyLimits: DepositLimit
    weeklyLimits: DepositLimit
    monthlyLimits: DepositLimit
    updatedDate: string
    playerCategory: string
    cooldownDate: string
    isLimitSetByAdmin: boolean
    maxDailyLimit: number
    isRequestAlreadyPending: boolean
  }
}

interface DepositLimitDataResponse {
  limitPerTransaction: DepositLimit
  limitPerDay: DepositLimit
  limitPerWeek: DepositLimit
  limitPerMonth: DepositLimit
  updatedDate: string
  isWinningPlayer: boolean
  depositLevel: string
  depositLimitCoolingPeriod: number
  tableLimitCoolingPeriod: number,
  isLimitSetByAdmin: boolean,
  maxDailyLimit: number,
}

interface FantasyGameUrlResponse {
  userId: number
  accessToken: string
  url: string
}

interface FinishedLeaderboardResponse {
  lbList: {
    id: string | number
    gameType: string
    name: string
    winnings: number
    coins: number
    rank: number
    desc: string
    endDate: string
    startDate: string
  }
}

interface FtdBonusLedgerResponse {
  list: {
    gameType: string
    blinds: string
    buyIn: number
    unlockedBonus: number
    date: string
  }[]
  totalRecords: number
}

interface FtdBonusOverviewResponse {
  data: {
    expiringOn: string
    expiredBonus: number
    unlockedBonus: number
    eligibleBonus: number
    lockedBonus: number
  }
  [k: string]: unknown
}

interface LeaderboardWinningLedgerResponse {
  list: {
    name: string
    prize: number
    rank: number
    startDate: string
    endDate: string
    gameType: string
    isCash: boolean
    dateTime: string
  }[]
  totalRecords: number
}

interface MyRewardsAddressListResponse {
  list: {
    addressId: string
    addressLabel: string
    addressLine1: string
    addressLine2: string
    city: string
    fullName: string
    isDefault: boolean
    mobile: string
    pinCode: string
    state: string
  }[]
}

interface ExpiredTargetsResponse {
  expiredTargetsList?: {
    targetId: number
    expireOn: string
    totalCoinsEarned: number
    totalClaimedPrizeAmount: number
    targetName: string
  }[]
  totalRecords?: number
}

interface TdsCertificateResponse {
  tdsList: {
    financialYear: string
    quarter: number
    tdsUri: string
  }[]
}

interface RedeemGiftCardResponse {
  status: string
  txnId: string
  bonusAmount: number
  createdDate: string
  updatedDate: string
  voucherCode: string
  voucherCodeDescription: string
  tickets:{
    name: string
    startDate: string
  }[]
  bonusStatus: string
  releaseDocument: string
  aadharDigilockerUrl: string
  releaseMessage: string
  userSelectedState: string
  digiLockerUrlError: string
}

interface WithdrawAmountResponse {
  tdsRequired: boolean
  amount: number
  taxableAmount: number
  nonTaxableAmount: number
  tds: number
  fee: number
  feeApplicableAmount: number
  tdsPercent: number
  instantWithdrawalFeeAmount: number
  rateOfInstantWithdrawalFee: number
}

interface ReferralListResponse {
  referralList: {
    referralName: string
    mobile: string | number
    totalBonusEarned: number
    stages: {
      key: string
      title: string
      earned: number
      status: string
      coinType?: string
      releaseMethod?: string
      totalCoins?: number
      slabRange?: string
      rakebackEarned?: number
      expectedEarnings?: number
    }[]
    registrationDate: string
    totalCoins: number
  }[]
  totalRecords: number
}

interface TargetDetailsResponse {
  milestones: {
    hands: number
    coins: number
    claimDate: string
    milestoneId: number
    totalClaimedPrizeAmount: number
    totalCoinsSpent: number
    claimCount: number
    isMultiClaimAllowed: boolean
    isClaimable: boolean
    prizes: {
      type: string
      value: number
      tournamentName: string
      tournamentStartDate: string
      refundType: string
      refundReason: string
    }[]
  }[]
  targetName: string
  fromDate: string
  toDate: string
  totalCoinsConsumed: number
  totalCoinsEarned: number
  isExpired: boolean
  totalClaimsCount: number
  totalClaimedPrizeAmount: number
  stakes:{
    smallBlind: number
    bigBlind: number
  }[]
  gameTypes:{
    miniGamesTypeId: number
    miniGamesTypeName: string
  }[]
  tournamentTypes:{
    tournamentTypeId: number
    tournamentTypeName: string
  }[]
  isAllStakesIncluded: boolean
}

interface PromotionEarning {
  label: string
  earnings: number
  isActive: boolean
  imageUrl: string
  id: string | number
}

interface UserLeaderboardEarningDetailsResponse {
  totalEarnings: number
  currentDayEarnings: number
  currentWeekEarnings: number
  currentMonthEarnings: number
  earningSince: string
  promotionEarnings: {
    cashAnniversary: PromotionEarning | null
    cashSmash: PromotionEarning | null
    lic: PromotionEarning | null
    cashRoyale: PromotionEarning | null
    aof: PromotionEarning | null
  }
  promotionWiseEarnings: PromotionEarning[]
}

interface AddCashResponse {
  id?: string
  orderId?: string
  txnId?: string
  clientAuthToken?: string
  clientTokenExpiry?: number
  amount?: number
  customerDetails?: {
    email: string
    mobile: string
  }
  paymentParams?: {
    hash : string
    key : string
    txnid: string
    amount : number
    productinfo : unknown
    email : string
    surl : string
    furl : string
    curl : string
    udf1 : string
    udf2 :string
    udf3: string
    firstname: string
    lastname: string
    phone: string
    pg: string
    bankcode: string
    ccname?:string
    ccnum?: string
    ccexpmon?: string
    ccexpyr?: string
    vpa?: string
  }
  paymentUrl?: string
  gatewayCode?: string
}


interface WithdrawableBalanceResponse {
  deposit: {
    totalDeposits: string
    totalEligibleAmountWithoutTax: string
    totalTaxableWithdrawals: string
    date: string
    id: number
    totalWithdrawals: string
    transactionAmount: string
    transactionType: string
    totalDepositFlag: string
    totalWithdrawFlag: string
    totalExemptionFlag: string
    totalTaxableWithdrawFlag: string
  }[]
  winnings: number | string
  depositAmount: number | string
  lockedAmount: number | string
  withdrawableBalance: number | string
  nonTaxableWithdrawalAmount: number | string
}

interface PaymentStatusResponse {
  isFraud: boolean
  amount: number
  totalAmount: number
  createdDate: string
  depositCode: string
  depositCodeDesc: string
  paymentStatus: string
  txnid: string
  updatedDate: string
  tickets: {
    name: string
    startDate: string
    serverId: string
    serverUrl: string
    tourneyId: string
  }[]
  rcb: string
  fppBonus: number
  bonusStatus: string
  releaseDocument: string
  aadharDigilockerUrl: string
  releaseMessage: string
  userSelectedState: string
  digiLockerUrlError: string
  isFtd?: boolean
  maxBonus?: boolean
  maxBonusAmount?: number
  bonusAmount?: number
  totalAmountWithBonus?: number
  paymentMethod: string
  gatewayFees:any
  gstApplicableOnDeposit: boolean
  amountToBeCredited: number
  gst: {
    rate: number
    refundRate: number
    amount : number
    amountToBeRefunded : number
    refundBalanceType : number
  }
  processType: string
  paidAmount: number
  utr: string
  rateOfFeeApplicable:number
  isWithdrawalFeeWaived: iboolean
  tdsAmount: number
  feeAmount: number
  closingBalance: number
  paymentReceivingMode: string
  paymentAccountDetails:any
  previousStatus: string
  discountAppliedOnFeeAmount: string
  isRefunded: boolean
  paymentGatewayTxnId: string
  withdrawalFeeAmount: string
  feeRefundTime: string
}

interface ActiveTargets {
  targetId: string
  targetName: string
  expireOn: string
  totalCoinsEarned: number
  totalCoinsConsumed: number
  isAllStakesIncluded?: boolean
  createdOn?: string
  isSeen?: boolean
  totalEligibleCoins?: number
  milestones:{
    milestoneId: number
    coins: number
    prizes:{
      type: string
      value: number
      tournamentName: string
      startDate: string
    }[]
  }[]
  activeMilestone?: {
    milestoneId: number
    coins: number
    prizes: {
      type: string
      value: number
      tournamentName: string
      tournamentStartDate: string
    }[]
  }
  stakes:{
    smallBlind: number
    bigBlind: number
  }[]
  gameTypes:{
    miniGamesTypeId: number
    miniGamesTypeName: string
  }[]
  tournamentTypes:{
    tournamentTypeId: number
    tournamentTypeName: string
  }[]
}

interface UserTargetSummaryResponse {
  activeTargets: ActiveTargets[]
  totalWinningAmount: number
  totalTicketsAmount: number
  totalRccAmount: number
  totalRcbAmount: number
  totalCashAmount: number
  hasExpiredTargets: boolean
}

interface UserNotificationsResponse {
  notifications: {
    title: string
    description: string
    date: string
    type: string
    readStatus: number
    notificationUserId: string
  }[]
  totalNotifications: number
}

interface UserDisplaySegmentsResponse {
  displaySegments: {
    segmentKey: string
    segmentName: string
  }[]
}

interface UserCoinEnquiryResponse {
  totalCoins: number
}

interface TargetCoinsDetailsResponse {
  coinsLedger: {
    fromDate: string
    toDate: string
    earnedCoins: number
    gameType: string
    blinds: string
  }[]
  totalRecords: number
}

interface TableListResponse {
  list: {
    playersCount: number
    gameId: number
    listType: string
    id: string
    serverAddress: string
    newGameEngine: true
    maxPlayersCount: number
    currentPlayersCount: number
    uniquePlayerId: number
    zoomConfigId: number
    roomId: string
    [k: string]: unknown
  }[]
}

interface TableHistoryResponse {
  tableList: {
    blinds: string
    buyIn: number
    gameType: string
    miniGamesTypeId: number
    internalRef: string
    startGameTime: string
    winLoss: string | number
    gameName: string
    rank: number
    tournamentName:string
    isTicket: boolean
    totalNoOfEntries: number
    totalNoOfHands: number
  }[]
  totalRecords: number
  gameType: string
}

interface StateListResponse {
  states: {
    label: string
    value: string
  }[]
}

interface MyRewardsStoreAddressModalStatesResponse {
  statesList: {
    label: string
    value: string
  }[]
}

interface ReferralTransactionsResponse {
  referralTransaction: {
    rank: number
    referralName: string
    bonusType: string
    bonusAmount: number
    date: number
    coinType: number
  }[]
  totalRecords: number
}

interface WeeklyReferralsPayload {
  weekly_active: boolean
  page_number: number
  page_size: number
}
interface WeeklyReferralsResponse {
  currentPage: boolean
  hasNext: boolean
  totalActiveReferrals: number
  totalExpiredReferrals: number
  referralList: Array<{
      userName: string
      signUpDate: number | null
      expiredDate: number | null
      lastActive: number | null
      weeklyEarnings: number
      totalEarnings: number
      inactivityReason: string | null
      encryptedNumber: string
  }>
  expiredReferralList:Array<{
      userName: string
      signUpDate: number | null
      lastActive: number | null
      weeklyEarnings: number
      totalEarnings: number
      inactivityReason: string | null
  }>
}
interface RefrereeReferrerInfoResponse {
  isReferree: boolean
  isReferrer: boolean
}
interface RefrereeReferrerEarningResponse {
  reward: number
  isRewardForReferrer: boolean
  isDailyReward: boolean
  rafRewardInfo:{
    id: string
    date: string
    type: string
    subType: string
  }
}
interface WeeklyRewardSlabResponse {
  totalRewardLimit: number
  rewardBanner:{
      title: string | null
      value: number | null
      info: string | null
  }
  rewardSlabs: Array<{
      slabIndex: number | null
      lowerLimit: number | null
      upperLimit: number | null
      rakebackPercent: number | null
  }>
}
interface WeeklyRewardSlabTargetResponse {
  totalEarnings: number
  weeklyTotalEarnings: number
  bonusPercent: number
  lifetimeEarningLimitReached: boolean
  maxEarningLimit: number | null

  currentReward: {
      rewardPercent: number | null
      upperLimit: number | null
      lowerLimit: number | null
  } | null
  targetReward: {
      rewardPercent: number | null
      upperLimit: number | null
      lowerLimit: number | null
  } | null
}
interface GetReferredByInfoResponse {
  referrerInfo: {
      activeAvatar: string,
      avatarExternalImage: string,
      referrerAvatar: string
      referredBy: string
      referredOn: number | null
      expiringOn: number | null
      totalEarnings: number
      totalDailyEarnings: number
      message: string
  } | null
  pendingRewards: {
      title: string | null
      value: number | null
      info: string | null
  }| null
  lifetimeEarningLimitReached: boolean
  maxEarningLimit: number | null
}

interface ReferralCodeResponse {
  referralCodeData: {
    referralCode: string
    friendsInvited: number
    invitationsLeft: number
    bonusLeft: number
    bonusEarned: number
    bonusBreakup: {
      activityKey: string
      activityDesc: unknown
      bonusEarned: number
      coinType: number
    }[]
    rafStatus: string
  }
}

interface RecentClaimsResponse {
  claimsList: {
    targetName: string
    hands: number
    coins: number
    claimDate: string
    prizeList: {
      type: string
      value: number
      tournamentName: string
      tournamentStartDate: string
    }[]
  }[]
  totalRecentClaims: number
}

interface PromoCardsResponse {
  cardsList: {
    description: string
    id: string
    isApplied: false
    isExpired: false
    isFeatured: boolean
    code: string
    coinCriteria: string
    couponTag: string
    expireOn: string
    minDeposit: number
    tournamentName: string
  }[]
}

interface PokerBreakDataResponse {
  pokerBreakOptionList: {
    label: string
    value: string
  }[]
}

interface PersonalisedTargetTicketsResponse {
  tickets: {
    name: string
    startDate: string
  }
  totalRecords: number
}

interface CashierBalancesResponse {
  rewardsPoints?: number
  real?: {
    bonus: number
    totalBalance: number
    lockedAmount: number
    withdrawableAmount: number
    availableLimit: number
    minimumDeposit: number
    winAmount: number
    depositAmount: number
    availableCount: number
  }
  commission?: number
  fyTdsSettlementSummary?: any
  fppBonus?: {
    total: number
    haveFpp: boolean
  }
  practice?: {
    total: number
    isPracticeChipsClaimed: boolean
  }
  pendingDeposits?: {
    paymentStatus: string
    txnId: string
    amount: number
    createdDate: string
    updatedDate: string
  }[]
  pendingWithdraws?: string[]
}

interface PendingBonusResponse {
  pendingBonuses: {
    id: string
    bonusType: string
    codeUsed: string
    amount: number
    amountType: string
    expiryDays: number
    tourneyBonuses:{
      tourneyName: string
      tourneyStartDate: string
    }[]
    releaseDocument: string
    aadharDigilockerUrl: string
    releaseMessage: string
    digiLockerUrlError: string
  }[]
  showBonusModal: boolean
  signUpBonusAmount: number
  signUpBonusType: string
  totalBonusAmount: number
  userSelectedState: string
}

interface PaymentGatewayResponse {
  paymentModes: string[]
  walletsList: {
    code: string
    logo: string
    name: string
    transactionSuccessRate: string
  }[]
  cardsList: {
    code: string
    logo: string
    name: string
    transactionSuccessRate: string
  }[]
  bankList: {
    code: string
    logo: string
    name: string
    transactionSuccessRate: string
  }[]
  savedCardsList: {
    cardNo: string
    expiry: string
    name: string
    paymentOptionId: string
    logo: string
    cardIsin: string
  }[]
}

interface OfflineTournamentRegStatusResponse {
  rebuyAllowed: boolean
}

interface MyRewardsHistoryTransactionsResponse {
  transactionsList: {
    diamond: string
    levelChangeStatus: string
    month: string
    newLevel: string
    title: string
    txnId: string
    txnType: string
    currentLevel: string
    weekEnd: string
    weekStart: string
    rewardType: string
    dateTime: string
    diamondConsumed: string
    redemptionType: string
  }[]
  totalRecords: number
}

interface LeaderboardItem {
  name: string
  description: string
  startDate: string
  endDate: string
  paidPlaces: number
  prizePool: number
  gameType: string
  isActive: boolean
  prize: number
  startTime: string
  endTime: string
  points: number
  id: string
  leaderboardId: string
  intervals: [
    {
      startTime: string
      endTime: string
    }
  ]
  stakesGroup: string
  userData: {
    winnings: number
    coins: number
    rank: number
  }
}[]

interface MyLeaderboardResponse {
  recentLeaderboard: LeaderboardItem
  currentLeaderboard: LeaderboardItem
  mostLeaderboard: LeaderboardItem
}

interface MyCareerStatsResponse {
  userData?: {
    [user_id: string]: {
      [mini_game_type: string]:  {
        vpip: number
        pfr: number
        wtsd: number
        wsd: number
        steal: number
        checkRaise: number
        threeBet: number
        foldToThreeBet: number
        cbet: number
        foldToCbet: number
        allin: number
        ats: number
        fold: number
        fta: number
      }
    }
  }
  error?: unknown
}

interface HandHistoryResponse {
  hands: {
    blinds: string
    bigBlind: number
    smallBlind: number
    ante: number
    handId: string
    startDateTime: string
    tableRit: boolean
    winLoss: string | number
    playerCards: string[]
    tableCards: string[]
    tableRitCards: string[]
    isDoubleBoard: boolean
    isBombPot: boolean
    doubleBoardCards: string[]
    bombAnte: number
  }[]
  totalRecords: number
  blinds: string
  buyIn: number
  gameType: string
  miniGamesTypeId: number
  tableId: number
  startDateTime: string
  tournamentName: string
  winLoss: string | number
  rank: number
  tourTypeId: number
  bigBlind: number
  smallBlind: number
  tableRit: boolean
  gameName: string
  tournament_id?: string | null
  game_variant?: string
}

interface DetailList {
  [k: string]: {
    tableCards: string[]
    usersAction: {
      action: string
      bet: number
      position: number
      username: string
      userId: number
    }[]
  },
  doubleBoardCards: string[]
  isDoubleBoard: boolean
  isBombPot: boolean
  bombAnte: number
}

interface HandHistoryDetailResponse {
  type: string
  handId: string
  tableRit: boolean
  tableCards: string[]
  tableRitCards: string[]
  totalPotAmount: number
  summaryList: {
    userId: string
    username: string
    position: number
    winType: string
    winLoss: string | number
    isMuckEnabled: boolean
    round: number
    playerCards: string[]
    startingChips: number
    seatId: number
  }[]
  detailList: DetailList
}

interface ActiveLeaderboardResponse {
  result: {
    [gameType_bigBlind: string]: true
  }
}

interface KycHyperVergeStatusResponse {
  kycDocDetails: {
    email: {
      status: string,
      emailId: string,
    },
    address: {
      documentNumber: string,
      type: string,
      status: string,
      name: string,
      dob: string,
      documentAddress: string,
      imageUrl: string,
      docComment: string,
      state: string,
      docUrl: string,
      supportDocType: string,
      attempt_count: number
    },
    pan: {
      documentNumber: string,
      status: string,
      dob: string,
      name: string,
      docComment: string,
      attempt_count: number
    },
    selfie: {
      status: string,
      faceMatch: boolean,
      docComment: string,
      attempt_count: number
    },
  },
  reKycDocDetails: {
    address: {
      documentNumber: string,
      type: string,
      status: string,
      name: string,
      dob: string,
      documentAddress: string,
      imageUrl: string,
      docComment: string,
      state: string,
      docUrl: string,
      supportDocType: string,
      attempt_count: number
    },
    pan: {
      documentNumber: string,
      status: string,
      dob: string,
      name: string,
      docComment: string,
      attempt_count: number
    },
    selfie: {
      status: string,
      faceMatch: boolean,
      docComment: string,
      attempt_count: number
    },
  },
  kycActiveWorkflow: string,
  kycLastAttemptTime: string,
  kycStatus: boolean,
  kycExpiry: string,
  reKycWorkflow: string,
  depositLimit: number,
  reKycCount: number
}

interface FetchUpiIdResponse {
  kind: string
  msg: any
}

interface LeaderboardUserData {
  rank: number
  fullName: string
  img: number
  mobile: string
  location: string
  regDate: string
  gameName: string
  totalWinnings: number
  tournamentsWon: number
  tournamentsCashed: number
  tournamentsPlayed: number
  npsSilver: number
  npsBronze: number
  username: string
  points: number
  prize: number
}

enum TopUsersRankOption {
  ONE = 'rank1',
  TWO = 'rank2',
  THREE = 'rank3'
}

interface LeaderboardUsersResponse {
  userList: LeaderboardUserData[]
  currentUserData: {} | LeaderboardUserData
  topUsers: {
    [key in TopUsersRankOption]?: LeaderboardUserData
  }
  info: string
  updateNote: string
  startDate: string
  endDate: string
  startTime: string
  endTime: string
  updateDate: string
  isPodium: boolean
  isDummyList: boolean
  howItWorks: string
  pointCriteria: string
  isActive: boolean
  leaderboardName: string
  paidPlaces: number
  prizePool: number
  promotionType: string
  promotionIcon: string
  promotionLink: string
  promotionName: string
  filterType: string
  gameFormat: string
  stakesGroup: string
  leaderboardStartDateTime: string
  leaderboardEndDateTime: string
  previousLeaderboardId: number
  leaderboardGroupId: number
}

interface LeaderboardGroup {
  id: string
  name: string
  description: string
  startDate: string
  endDate: string
  filterType: string
  paidPlaces: number
  prizePool: number
  pointCriteria: string
  gameType: string
  isActive: boolean
  startTime: string
  endTime: string
  isPodium: boolean
  promotionLink: string
  updatedLbDate: string
  userData: ObjectInterface
  stakesGroup: string
  stake: string
  imageUrl: string
  leaderboards:  {
    id: string
    name: string
    startDate: string
    endDate: string
  }[]
  intervals: {
    startTime: string
    endTime: string
  }[]
}

interface GetLeaderboardResponse {
  leaderboardList: {
      promotionName?: string
      promotionType?: string
      promotionStartDate?: string
      promotionEndDate?: string
      promotionInfo?: string
      promotionDesc?: string
      promotionPrizePool?: number
      promotionIcon?: string
      promotionUrls?: string
      leaderboardGroup?: LeaderboardGroup
      recentWinnings?: number
    }
    | LeaderboardGroup
  totalCashPromotionWinnings?: number
}

interface LockedAmountResponse {
  deposit: {
    codeUsed: string
    depositAmount: number
    realBal: number
    coinsEarned: number
    date: string
    id: number
    lastDepositCoins: number
    remainingCoinsEarned: string
    amountWithdrawal: string
    amountBalance: number
  }[]
  totalCashBal: number
  realCashBonus: number
  lockedAmount: number
  withdrawableAmount: string
}

interface PokerSchoolVideoRatingResponse {
  ratingsData: {
    individualRating: number
    globalRating: number
    videoId: string
  }
}

interface MyRewardsStoreProductsResponse {
  productsList: {
    productId: number
    title: string
    titleTextColor: string
    subTitle: string
    subTitleTextColor: string
    desc: string
    image: string
    image2x: string
    image3x: string
    backgroundImage: string
    backgroundImage2x: string
    backgroundImage3x: string
    shareableImage3x: string
    shareableMessage: string
    categoryKey: string
    rewardDeliveryType: string
    diamondsRequired: boolean
    diamondBtnTextColor: string
    diamondBtnBgColor: string
    claimBtnTextColor: string
    claimBtnBgColor: string
    tournamentName: string
    tournamentStartDate: string
  }[]
  totalRecords: number
}

interface PokerSchoolQuizResponse {
  quiz: {
    videoId?: string
    [k: string]: unknown
  }[]
  quizId: string
  totalQuestions: number
}

interface PokerSchoolFreeQuizResponse {
  quizzes: {
    id: string
    type: 'quiz'
    [k: string]: unknown
  }[]
}

interface PokerSchoolLastSeenCourseResponse {
  lastSeenCourses: ArrayType
}

interface PokerSchoolUserProgressResponse {
  userProgress: {
    courseId: string
    videoProgressDuration: number
    chapterProgress: ArrayType
    [k: string]: unknown
  }[]
  courseProgress:{
    [k: string]: {
      videoProgressDuration: number
    }
  }
}

interface SchoolBadgeHeaderResponse {
  currentStatus: ObjectType
  individualStatus: ObjectType
}

interface SchoolBadgeInfoResponse {
  userBadgeProgressInfo: ObjectType
}

interface SchoolChapterDetailsResponse {
  chapterDetails: ObjectType
  videos: ArrayType
  quizzes: ArrayType
}

interface SchoolCourseDetailsResponse {
  courseDetails: ObjectType
  courseChapterDetails: ArrayType
}

interface SchoolCoursesChaptersDetailsResponse {
  course: ArrayType
}

interface SchoolCoursesResponse {
  courses: ArrayType
}

interface GameLoginLocationCheckResponse {
  isLocationAllowed: boolean
  isDeviceParamsAllowed: boolean
}

interface SchoolEarnedBadgeResponse {
  earnedBadge: ArrayType
}

interface SchoolFeedsResponse {
  feeds: ArrayType
}

interface SchoolFreeLessonResponse {
  freeLessons: ArrayType
}

interface SchoolHomeScreenResponse {
  homeScreen: ArrayType
  homeScreenOrder: ArrayType
  homeScreenLiveStream: ArrayType
  homeScreenCourses: ArrayType
  homeScreenFreeLessons: ArrayType
  homeScreenQuizzes: ArrayType
  homeScreenBanners: ArrayType
  homeScreenFeeds: ArrayType
  homeScreenLiveStreamHeader: string
  homeScreenCoursesHeader: string
  homeScreenFreeLessonsHeader: string
  homeScreenQuizzesHeader: string
  homeScreenBannersHeader: string
  homeScreenFeedsHeader: string
  homeScreenRecommended: ArrayType
  homeScreenIncompleteCourses: ArrayType
}


interface SchoolLearningDetailsResponse {
  courseDetails: ObjectType
  courseChapterDetails: ObjectType
}

interface PostUserSchoolProgressResponse {
  badgeAchieved: ArrayType
}

interface GetRequestArrayInterface<M, N> {
  key: M
  value: N
}[]

type TdsCertificateRequest = GetRequestArrayInterface<'financial_year', string>

interface PromoCardsRequestType {
  params?: GetRequestArrayInterface<'code_type', string>
  withAuth?: boolean
}

interface CheckDepositCodeRequestType {
  code: string
}

interface DepositLimitRequest {
  declaration_form?: boolean
  operation_type: 'increase' | 'decrease'
  transaction_amt_limit: number
  daily_amt_limit: number
  daily_no_of_trans: number
  weekly_amt_limit: number
  weekly_no_of_trans: number
  monthly_amt_limit: number
  monthly_no_of_trans: number
}

interface TableLimitResponse {
  cashTableLimit: {
    options: ArrayType
    defaultOption: number | string
    updatedDate: string
  }
  ofcTableLimit: {
    options: ArrayType
    defaultOption: number | string
    updatedDate: string
  }
}

interface UserDetailsResponse {
  personalInformation?: {
    firstName: string
    lastName: string
    email: string
    emailVerified: number
    mobile: number
    gender: string
    dateOfBirth: string
    facebookId: string
    googleId: string
    docUpdatedDate: string
    avatarImg: number
    username: string
    uuid: string
    supportCallAllowed: boolean
    appInstanceId: string
  }
  account?: {
    accountHolderName: string
    accountType: string
    accountNumber: number
    ifscCode: string
    bankName: string
    branchName: string
    docUpdatedDate: string
    upi: string
    upiAccountHolderName: string
    bankStatus: string
    upiStatus: string
    defaultMethod: string
    bankUpdate: {
      accountHolderName: string
      accountNumber: number
      ifscCode: string
      bankName: string
      bankStatus: string
      createdAt: string
    }
    upiUpdate: {
      upiHolderName: string
      createdAt: string
      upi: string
      upiStatus: string
    }
  }
  kycStatus: boolean
  currentLBWinnings?: {
    leaderboardId: string
    leaderboardGroupId: string
    paidPlaces: number
    lbEndTime: string
    topPrize: number
    rank: number
    coins: number
    winning: number
  }
  ftdBonus?: {
    ftdStatus: boolean
    ftdPromotionMsg: string
    ftdFeaturedCode: string
  }
  userNameDetails?: {
    isChanged: boolean
    sessionCount: number | null
  }
  postSignupBonusCode?: {
    isBonusApplicable: boolean
    bonusExpiry: string
  }
  personalisedTargets?: {
    hasActiveTargets: boolean
    hasExpiredTargets: boolean
    activeTargets: ActiveTargets[]
  }
  dailyLbWinnings: number
  lifetimeLbWinnings: number
  showTournamentLeaderboard?: boolean
}

interface WithdrawDetailResponse {
  account?: {
    accountHolderName: string
    accountType: string
    accountNumber: number
    ifscCode: string
    bankName: string
    branchName: string
    docUpdatedDate: string
    upi: string
    upiAccountHolderName: string
    bankStatus: string
    upiStatus: string
    defaultMethod: string
    bankUpdate: {
      accountHolderName: string
      accountNumber: number
      ifscCode: string
      bankName: string
      bankStatus: string
      createdAt: string
    }
    upiUpdate: {
      upiHolderName: string
      createdAt: string
      upi: string
      upiStatus: string
    }
  }
  kycStatus: boolean
  balances: {
    withdrawable: number
    win: number
    nonTaxableWithdrawalAmount: number
  }
}


interface Ticket {
  ticketId: number | string
  source: string
  used: boolean
  expireOn: string
  buyIn: number
}

interface ResponseWithTournaments {
  tournamentList: {
    [id: string]: {
      name: string
      typeId: string
      type: string
      startDate: string
      expireOn: string
      buyIn: number
      tickets: Ticket[]
    }
  }
  totalRecords: number
}

interface ResponseWithTicketList {
  ticketList: Ticket[]
  totalRecords: number
}

type UserTicketsResponse = ResponseWithTournaments | ResponseWithTicketList

interface RevertWalletTransactionRequest {
  txn_id: string
  type: string
}

type ValidateDepositAmountRequest = commonRequestParamsType & {
  amount: number
  deposit_code?: string
}
interface ValidateDepositAmountResponse {
  customerId: string
  gatewayFees: any
  gstApplicableOnDeposit:boolean
  amountToBeCredited: number
  gst: {
    rate: number
    refundRate: number
    amount: number
    amountToBeRefunded: number
    refundBalanceType: number
  }
}

type GetCardInfo =  {
  card_digit: string
}

type PostRewardClaimDetailsRequest = commonRequestParamsType & {
  reward_id: string
  address_id?: string
}

interface PostRewardClaimDetailsResponse {
  txnId: string
  txnType: string
  remainingDiamonds: number
}

interface MyRewardsCategoriesResponse {
  categoriesList: Array<{
    title: string
    name: string
  }>
}

interface ActiveMissionsResponse {
  min_shield_score: number
  is_mission_assigned_in_lifetime: boolean
  missions: {
    id: number
    title: string
    task_type: string
    reward_type: string
    reward_amount: number
    end_time: string
    target_value: number
    current_progress: number
    mini_game_type_id: number
    tournament_type_id: number
    coin_type: number
    game_type: number
    stakes_details: {
      big_blinds: Array<string>
    }
  }
  reward_info: {
    total_earned_coins: number
    available_rcb: number
    available_rcc: number
  }
}

interface MissionsRewardsWonResponse {
  min_shield_score: number
  earned_rewards: {
    id: number
    title: string
    reward_amount: number
    reward_type: string
    date: string
    reference_no: string
  }
}

interface BadBeatInfoResponse {
  totalBadBeatsGiven: number
  totalBadBeatsReceived: number
  totalShowdownHands: number
  runMeterScore: number
  recentBadBeatsGiven?: Array<BatBeatItemType>
  recentBadBeatsReceived?: Array<BatBeatItemType>
  recentPlatformBadBeats?: Array<BatBeatItemType>
}

type BatBeatItemType = {
  big_blind: number
  tournament_title?: string
  small_blind: number
  timestamp: string
  player_b_hand_type: string
  round_type: string
  player_a_hand_type: string
  profit_loss: number
  game_type: string
  player_a_equity: number
  player_b_equity: number
  community_cards: Array<BadBeatCardType>
  player_a_cards: Array<BadBeatCardType>
  player_b_cards: Array<BadBeatCardType>
  player_a_username?: string
  player_b_username?: string
  player_a_tie_percentage: number
  player_b_tie_percentage: number
  player_a_win_percentage: number
  player_b_win_percentage: number
  bad_beat_given_by?: string
}

type BadBeatCardType = {
  card_suit: string
  card_value: number
  selected?: boolean
}

interface BadBeatSummaryRequest {
  userIds: number[]
}

interface BadBeatSummaryItem {
  totalBadBeatsGiven: number
  totalBadBeatsReceived: number
  totalShowdownHands: number
  runMeterScore: number
  lastUpdated: number
}

interface BadBeatSummaryResponse {
  [key: string]: BadBeatSummaryItem
}


type PokerTvHomeRequest = {
  section?: string,
  language?: string
}

type PokerTvSeriesDataRequest = {
  limit: number
  offset: number
  section: 'poker_tv' | 'learn'
  language?: 'en' | 'hi'
  content_type: 'shorts' | 'videos' | ''
  type: 'series' | 'sub_series'
}

type PokerTvShortsDataRequest = {
    id: number
    sub_series_id: number
    lang?: 'en' | 'hi'
    limit?: number
}

type PokerTvWatchlistStatusRequest = {
  video_id?: number
}

type PokerTvWatchlistCategoryRequest = {
  is_watchlist?: boolean
}

type VideoWatchedActivityPokerTvRequest = {
  video_id :  number
  series_id :  number
  sub_series_id :  number
  video_duration_watched : number
  finished_video :  boolean
  section:  'poker_tv' | 'learn'
}

  /**
   * Poker Tv Individual Item Types
   */
interface PokerTvVideoItem {
  id: number
  available_lang: 'both' | 'en' | 'hi'
  tags?: Array<string>
  youtube_id:  string
  url:  string
  title:  string
  hosting:  string
  thumbnail_url: string
  description?:  string
  video_duration?: number
  starting_at?: string
  percentage_completed?: number
  video_duration_watched?: number
  series_id?: number
  sub_series_id?: number
  is_seen?: boolean
  published_at?: string
  is_added_to_watchlist?: boolean
}

interface PokerTvShortsItem {
  id: number,
  tags?: [],
  youtube_id:  string,
  url:  string,
  thumbnail_url: string,
  title:  string,
  hosting:  string,
  description?:  string,
}

interface PokerTvSeriesItem {
  id: number
  title: string
  shorts?: PokerTvShorts
  videos?: PokerTvVideos
  type: 'videos' | 'shorts' | 'mix'
  description?: string
  thumbnail_url?: string
  videos_count?: number
  shorts_count?: number
  }

interface PokerTvSectionItem {
  id: number
  title: string
  sub_title?: string
  description?: string
  section_type: PokerTvSectionType
  is_flattened: boolean
  sub_series?: Array<PokerTvSeriesItem>
  sub_series_type?: string
  banners?: PokerTvBanners
  thumbnail_url?: string
  sub_series_count: number
  }

interface PokerTvShortsDataResponse {
  id: number,
  title: string,
  description: string,
  url: string,
  youtubeId: string,
  hosting: string,
  availableLang: 'hi' | 'en',
  isLastPage: boolean,
  thumbnailUrl: string,
  next: Array<PokerTvShortsItem>
}

interface PokerTvBannerItem {
  id: 1
  title: string
  type:  string
  redirection_link:  string
  thumbnail_url: string
  description: string
  video?: PokerTvVideoItem
  short?: PokerTvShortsItem
  live_video?: PokerTvVideoItem
  series?: PokerTvSectionItem
}

type PokerTvSectionType = 'series' | 'carousal'

/**
* Poker TV Composite Types
*/

type PokerTvVideos = Array<PokerTvVideoItem>
type PokerTvShorts = Array<PokerTvShortsItem>
type PokerTvSections = Array<PokerTvSectionItem>
type PokerTvBanners = Array<PokerTvBannerItem>
type PokerTvSubSeries = Array<PokerTvSeriesItem>
interface PokerTvHomeScreenResponse {
  pokerTv: Array<PokerTvSections>
  learn: Array<PokerTvSections>
}

interface PokerTvSeriesDataResponse {
  seriesData: Array<PokerTvSeriesItem>
}

interface PokerTvUserActivityResponse {

}

type HyperKycSdkRequest = commonRequestParamsType & {
  'status': string,
  'transaction_id': string
  'workflow_id': string,
  'input_image_url'?: string,
  'kyc_type'?: string
}

type BannedStateRequest = commonRequestParamsType & {
  'workflow': string,
  'support_doc_type'?: string
  'file_name'?: string
  'state'?: string
  'kyc_type'?: string
}

type UploadDetailsRequest = commonRequestParamsType & {
  'front_file_name': string
  'back_file_name'?: string
}

interface UploadDocsRequest{
  uri: string
  uploadUrl: string
}

type KycVerifyEmailCommonRequest = commonRequestParamsType & {
  email: string
  type: string
  otp?: number
  token?: string
}

type ProfileUpdateExperiencedUserRequest = commonRequestParamsType & {
  isExperiencedUser: boolean
}

interface WalletTransactionRequest{
  offset?: number
  limit?: number
  transaction_type: string
  transaction_sub_type: string
}

interface LeaderboardRequest{
  leaderboard_type: 'tournament' | 'cash'
}

interface GetDataRequest{
  offset?: number
  limit?: number
}

interface MarkUserNotificationsReadRequest{
  notification_user_ids: number[]
}

interface UserNotificationsStatusResponse{
  isNewNotificationsAvailable: boolean
}

type WithdrawAmountRequest = commonRequestParamsType & {
  amount: number
  type: 'commission' | 'cash'
  txn_type: 'transfer' | 'withdraw'
  otp?: number // required if txn_type is withdraw
}

interface TableHistoryRequest {
  game_type: string
  from_date: string
  to_date: string
  offset?: number
  limit?: number
}

interface HandHistoryRequest {
  game_type: string
  internal_ref_no: string
  offset?: number
}

interface HandHistoryDetailRequest {
  game_type: string
  hand_id: string
}

interface PaymentRequestType {
  txn_id: string
  type?: "withdraw" | "deposit"  // default - "deposit"
  with_bank_details?: false
}

type SendOtpRequest = commonRequestParamsType & {
  uuid?: string
  mobile?: number
  email?: string
  send_to?: string
  send_for?: string
}

type SendDeleteAccountOtpRequest =  {
  otp_context: string
}

interface ForceFailPaymentResponse {
  txnId: string
  paymentStatus: string
  amount: string
}

interface CareerStatsRequest {
  gameType: string
  userId: string
  miniGameType: string
}

interface AppStaticConfigRequest {
  segmentKey: string
  isRelease: boolean
}

interface ErrorConfigRequest {
  segmentKey: string
  isRelease: boolean
}

type RedeemGiftCardRequest = commonRequestParamsType & {
  code: string
}

interface ProfileDetailsRequest {
  info_params: string
}

interface UserSchoolProgress {
  componentId: string
  componentType: string
  progressData:{
    status: string
    watchedTime?: string
  }
}[]

type LastSeenCourseComponentRequest = commonRequestParamsType & {
  LastSeenData: UserSchoolProgress
}

type UserSchoolProgressRequest = commonRequestParamsType & {
  bulkData: UserSchoolProgress
}

type UserSignInCredsRequest = commonRequestParamsType & {
  userKey: string
  pass: string
  key_type: "email" | "username"
  extras: ObjectType
}

interface CashTableListRequest {
  smallBlind: number
  bigBlind: number
  miniGameTypeId: number
  coinTypeId: number
  isBombpot: boolean
}

interface CashGamesRequest {
  coinTypeId: Array<number>
}

type ClaimTargetMileStoneRequest = commonRequestParamsType & {
  target_id: number
  milestone_id: number
}

interface TargetRequest {
  target_id: number
}

interface TargetCoinsDetailsRequest {
  offset?: number
  target_id: number
  limit?: number
}

interface RecentClaimsRequest {
  offset?: number
  limit?: number
  from_date?: string
  to_date?: string
  prize_type?: string
}

interface TableListRequest {
  lobbyId: number
  configId: number
}

interface LobbyListRequest {
  lobbyId: number
}

type SignupBonusCodeRequest = commonRequestParamsType & {
  app_type: number
  fingerprint_id: string
  campaign_code: string
}

interface IsUserNameAvailableRequest {
  username: string
}

interface UpdateFirebaseDeviceTokenRequest {
  device_token: string
  firebase_token: string
}

interface MyLeaderboardsRequest {
  filter_type: string
}

interface FinishedLeaderboardRequest {
  game_type: string
}

interface DeleteCardRequest {
  payment_option_id: string
}

interface ResponsibleGamingDataRequest {
  poker_break?: string
  custom_date?: string
  otp?: number
  app_instance_id?: string
  app_type?: number
  cash_table_limit: string
  ofc_table_limit?: string
}

type MyRewardsAddressAddRequest = commonRequestParamsType & {
  'full_name': string
  'mobile_number': string
  'address_line_1': string
  'city': string
  'state': string
  'pin_code': string
  'mark_as_default': boolean
  'address_label': string
  'address_line_2'?: string
}

type MyRewardsAddressDeleteRequest = commonRequestParamsType & {
  address_id: number
}

type UpdateProfileDetailsRequest = commonRequestParamsType & {
  username?: string
  first_name?: string
  last_name?: string
  state?: string
  state_id?: string
  gender?: string
  mobile?: string
  otp?: string
  email_otp?: string
  avatar_img?: number
}

interface LeaderBoardUsersRequest {
  leaderboard_id?: string
  group_id?: string
  start_date?: string
  gameType?: string
  offset?: number
  limit?:number
}

type PostSchoolVideoRatingRequest = commonRequestParamsType & {
  videoId: string
  individualRating: number
}

interface CardTypeResponse {
  cardType: string
}

interface ImageOnProfilePayload {
  image_name: string
}
interface ImageOnProfileResponse {
  response_id: string
  data: {
      stored: boolean
      avatar_external_image: string
  }
}

interface UploadImageRequest{
  uri: string,
  uploadUrl: string
}

interface PresignedImageUploadUrlResponse {
  response_id: string
  data: {
    pre_signed_url: string
    image_name: number
  }
}

interface UpdateInternalAvatarPayload {
  avatar_id: number
  active_avatar: 'internal'
}

interface UpdateInternalAvatarResponse {
  response_id: string
  data: {
  }
}

interface RaiseABugSignedUrlPayload {
  media_files: {
      file_name: string;
      file_size: number;
  }[];
}

interface RaiseABugSignedUrlResponse{
  response_id: string
  data: {
    response: {
      pre_signed_url: string
      image_name: number
    }[]
  }
}

interface ReportBugsPayload {
    category: string
    description: string
    hand_id: string
    game_info: {
      table_id: string,
      game_type: string
      minigames_type_id: number
      stake_bb: string
      tournament_id?: string
      hand_replayer_link?: string
    },
    device_info: {
      ip?: string
      os_name?: string
      os_version?: string
      device_name?: string
      device_type?: string
    },
    other_info: {
      app_version?: string
    },
    reported_users_list?: Array<string>
    media_files?:Array<string>
}

interface ReportBugsResponse {
  response_id: string
  data: {
    response: string
    timestamp: number
  }
}

interface TournamentWinnerItem {
  winner_id: string
  username: string
  rank: number
  amount: number
  image: string
  active_avatar: string
  avatar_external_image: string
  deal_making_accepted: string
  full_name: string
}

interface TournamentFinalTableItem {
  tournament_name: string
  date: string
  prize: string
  winners: Array<TournamentWinnerItem>
}

interface TournamentWinnersResponse {
  response_id: string
  data: {
    list: Array<TournamentFinalTableItem>
  }
}

interface TournamentWinnersPayload {
  tournament_id: number
  max_player_per_table: boolean
}

interface TournamentMarqueeWinnerItem {
  amount: number
  avatar_image: string
  city: string
  state: string
  name: string
  username: string
  tournament_id: string
  tournament_name: string
  profile_image: string
  user_id: number
}

interface TournamentMarqueeWinnersResponse {
  response_id: string
  data: {
    winners: Array<TournamentMarqueeWinnerItem>
  }
}

interface TournamentItem {
  tournament_id: string
  tournament_name: string
  entries: number
}

interface TournamentEventItem {
  date: string
  tournaments: Array<TournamentItem>
}

interface TournamentAllEventsResponse {
  response_id: string
  data: Array<TournamentEventItem>
}

type ActivateSendOtp = commonRequestParamsType & {
  'user_id': string
  'transaction_key': string
  'nonce': string
  'phno': string
  [k: string]: unknown
}

type ActivateLegacy = commonRequestParamsType &
  ({
      'userKey': string
      'key_type': "username" | "email" | "user_id"
      'pass': string
    }
    | {
    'firebase_token': string
    'provider': "facebook" | "google" | "apple"
  })

type ActivateUpdate = commonRequestParamsType & ({
  /**
   * user_id
   */
  'user_id': string
  /**
   * transaction_hash used by further set of API's API
   */
  'transaction_key': string
  /**
   * temp value to be used further transaction
   */
  'nonce': string
  'extras'?: {
    /**
     * Device ID's unique fingerprint form which user is communicating through
     */
    'device_fingerprint'?: string
    /**
     * 7 default value
     */
    'app_type': number
    /**
     * Brower agent from which the user is accessing the site
     */
    'browser_name'?: string
    /**
     * Size of a device screen
     */
    'screen_size'?: string
    /**
     * OS of the user's device
     */
    'operating_system'?: string
    /**
     * The device user is using to access site 1 default.
     */
    'device_type': string
    /**
     * branch finger print id from branch.io
     */
    'branch_fingerprint_id'?: string
    /**
     * promo code during sign up
     */
    'sign_up_code'?: string
    /**
     * partner id from promo
     */
    'partner_id'?: number
    /**
     * promo campaign id from promo code
     */
    'promocampId'?: number
    /**
     * 0 for default
     */
    'reg_type_id'?: number
    /**
     * User device model
     */
    'device_model'?: string
    /**
     * Package version
     */
    'pack_version'?: string
    /**
     * Build version
     */
    'build_version'?: string
    'utm_data'?: {
      'AD_PARTNER'?: string
      'AD_SET'?: string
      'AD_NAME'?: string
      'CUSTOMER_PLACEMENT'?: string
      'SOURCE'?: string
      'CHANNEL'?: string
      'CAMPAIGN'?: string
      [k: string]: unknown
    }
    [k: string]: unknown
  }
} & (
  | {
  /**
   * Otp send to user's email / phno
   */
  'mfa_code': string
  'mfa_channels': {
    'phno': {
      'number': number
      'country_code': string
      [k: string]: unknown
    }
    'email'?: string
    [k: string]: unknown
  }
  [k: string]: unknown
}
  | {
  'firebase_token': string
}
  ))

type UpdatePass = commonRequestParamsType & {
  /**
   * Key to Login with
   */
  'userKey': string
  /**
   * Key Type
   */
  'key_type': "username" | "email" | "user_id"
  /**
   * Password
   */
  'pass': string
  /**
   * New Password
   */
  'new_pass': string
  [k: string]: unknown
}

interface ForgetPassword {
  /**
   * Unqiue usernameemail or phone no
   */
  'uuid': string
  /**
   * A new password user wants to set
   */
  'password': string
  /**
   * Unqiue user's device finger print id
   */
  'fingerprint_id': string
  /**
   * One time password
   */
  'otp': string
  /**
   * User's operating system
   */
  'os'?: string
  /**
   * browser used
   */
  'browser_name'?: string
  /**
   * Device screen size
   */
  'screen_size'?: string
  /**
   * branch.io fingerprint
   */
  'branch_fingerprint_id'?: string
  /**
   * Type of a device user using
   */
  'device_type'?: string
  /**
   * 7 default value
   */
  'app_type'?: number
  /**
   * Package version
   */
  'pack_version'?: string
  /**
   * Build version
   */
  'build_version'?: string
  /**
   * User device model
   */
  'device_model'?: string
  [k: string]: unknown
}

type SignInOtp = commonRequestParamsType & {
  /**
   * Standardize the MFA / OPT implementation across the API Non Optional if user MFA (for login )/ Server's config(for sign up) is disabled
   */
  'custom_mfa'?: {
    /**
     * Otp send to user's email / phno
     */
    'mfa_code': string
    'mfa_channels': {
      'phno': {
        'number': number
        'country_code': string
        [k: string]: unknown
      }
      'email'?: string
      [k: string]: unknown
    }
    [k: string]: unknown
  }
  /**
   * Access Token when user to logs in via there Phone device
   */
  'firebase_token'?: string
  'otp_provider': "custom" | "firebase"
  'extras'?: {
    /**
     * Device ID's unique fingerprint form which user is communicating through
     */
    'device_fingerprint'?: string
    /**
     * 7 default value
     */
    'app_type': number
    /**
     * Brower agent from which the user is accessing the site
     */
    'browser_name'?: string
    /**
     * Size of a device screen
     */
    'screen_size'?: string
    /**
     * OS of the user's device
     */
    'operating_system'?: string
    /**
     * The device user is using to access site 1 default.
     */
    'device_type': string
    /**
     * branch finger print id from branch.io
     */
    'branch_fingerprint_id'?: string
    /**
     * promo code during sign up
     */
    'sign_up_code'?: string
    /**
     * partner id from promo
     */
    'partner_id'?: number
    /**
     * promo campaign id from promo code
     */
    'promocampId'?: number
    /**
     * 0 for default
     */
    'reg_type_id'?: number
    /**
     * User device model
     */
    'device_model'?: string
    /**
     * Package version
     */
    'pack_version'?: string
    /**
     * Build version
     */
    'build_version'?: string
    [k: string]: unknown
  }
  [k: string]: unknown
}

type SignUpOtp = commonRequestParamsType & ({
  'custom_mfa'?: {
    'mfa_channels'?: {
      'phno': {
        'number': number
        'country_code': string
        [k: string]: unknown
      }
      'email'?: string
      [k: string]: unknown
    }
    /**
     * Otp send to user's email / phno
     */
    'mfa_code'?: string
    [k: string]: unknown
  }
  /**
   * Access Token when user to logs in via there Phone device
   */
  'firebase_token'?: string
  'extras'?: {
    /**
     * Device ID's unique fingerprint form which user is communicating through
     */
    'device_fingerprint'?: string
    /**
     * 7 default value
     */
    'app_type': number
    /**
     * Brower agent from which the user is accessing the site
     */
    'browser_name'?: string
    /**
     * Size of a device screen
     */
    'screen_size'?: string
    /**
     * OS of the user's device
     */
    'operating_system'?: string
    /**
     * The device user is using to access site 1 default.
     */
    'device_type': string
    /**
     * branch finger print id from branch.io
     */
    'branch_fingerprint_id'?: string
    /**
     * promo code during sign up
     */
    'sign_up_code'?: string
    /**
     * partner id from promo
     */
    'partner_id'?: number
    /**
     * promo campaign id from promo code
     */
    'promocampId'?: number
    /**
     * 0 for default
     */
    'reg_type_id'?: number
    /**
     * User device model
     */
    'device_model'?: string
    /**
     * Package version
     */
    'pack_version'?: string
    /**
     * Build version
     */
    'build_version'?: string
    /**
     * bypass refer check TRUE - not apply referer check
     * */
    'bypass_refer_check': boolean
    [k: string]: unknown
  }
  [k: string]: unknown
} & {
  /**
   * Phno of the user registering
   */
  'phno': {
    'number': number
    'country_code': string
    [k: string]: unknown
  }
  /**
   * Email of the user
   */
  'email'?: string
  'name'?: string
  'username': string
  [k: string]: unknown
})

interface UserCoinsEnquiryRequest {
  from_date: string
  to_date: string
  stake_from?: string
  stake_to?: string
  game_types?: string
  tournament_types?: string
}

type InitiateKycRequest = commonRequestParamsType & {
  doc_type: string
  acc_no?: string
  ifsc_code?: string
  bank_name?: string
  app_instance_id?: string
  app_type?: number
  doc_sub_type?: number
  state?: number
  state_id?: number
  doc_no?: number
  front_file_name?: number
  back_file_name?: number
  dob?: number
  upi?: string
  set_default?: string
}

type AddCashRequest = commonRequestParamsType & {
  amount: number
  code?: string
  gateway_code: string
  payment_method?: string
  card_number?: number
  name?: string
  expiry_month?: string
  expiry_year?: string
  nb_code?: string
  vpa?: string
  wallet_code?: string
}

interface StateHero {
  user_image: string
  user_name: string
  user_medal_rank: number
  user_real_name: string
  user_state: string
  user_avatar_id: string
}

interface PokerShufflePersonalData {
  best_friend_avatar_img: string
  best_friend_hands_played_count: number
  best_friend_user_id: number
  best_friend_user_name: string
  biggest_tour_win_amount: string
  biggest_tour_win_date: string
  biggest_tour_win_id: number
  biggest_tour_win_name: string
  biggest_tour_win_percentage: number
  biggest_win_amount: number
  days_played_badge: boolean
  emoji_id: string
  fav_opponent_avatar_img: string
  fav_opponent_badge: boolean
  fav_opponent_no_hands_played: number
  fav_opponent_no_hands_won: number
  fav_opponent_user_id: number
  fav_opponent_user_name: string
  is_rit_game: boolean
  no_days_played: number
  no_tournaments_played: number
  player_card: string
  rival_avatar_img: string
  rival_no_hands_lost: number
  rival_user_id: number
  rival_user_name: string
  state_hero_list: StateHero[]
  table_card_1: string
  table_card_2: string
  throwable_id: string
  total_hands_played: number
  tour_cashed: number
  tour_rank_holder: number
  tour_rank_holder_percentage: number
  tour_win_badge: boolean
  tour_win_percentage: number
  tournament_played_badge: boolean
  user_id: number
  user_state_name: string
  days_played_badge_percentage: number
  emoji_position: string
  fav_opponent_badge_percentage: number
  fav_opponent_win_percentage: number
  throwable_percentage: string
  tournament_played_badge_percentage: number
  tour_cashed_percentage: number
  tour_rank_holder_badge: boolean
  tour_win_badge_percentage: number
}

interface PokerShufflePublicData {
  goat_winner_address: string
  state_tour_max_played: string[]
  state_tour_max_cashed: string[]
  state_tour_max_podium: string[]
  state_max_leader_board_winnings: string[]
  state_max_winnings: string[]
  secs_per_withdrawl: number
  prize_money_dist: string
  prize_money_percentage: number
  goat_winner_name: string
  goat_winning_amount: string
  goat_winner_image: string
  leader_board_prize: number
  leader_board_low: number
  leader_board_high: number
  leader_board_micro: number
  leader_board_mid: number
  leader_board_vip: number
  no_of_royalFlush: number
  emoji_id: number
  emoji_id_percentage: number
  throwable_id: number
  throwable_id_percentage: number
  tour_1lac_winner: number
  tour_10lac_winner: number
  tour_20lac_winner: number
  tour_30lac_winner: number
}

interface PokerShuffleResponse {
  personalData: PokerShufflePersonalData
  publicData: PokerShufflePublicData
}

interface PlayerNotesResponse {
  playerNotes: {
    userId?: {
      note?: string
      color?: string
    }
  }
}

interface PlayerNote {
  userId: string
  color: string
  note: string
}

interface UserNotesRequest {
  userId: number[]
}

interface PutUserNotesRequest {
  userId: number
  note?: string
  color?: string
}

interface MSiteStaticConfigRequest {
  mSiteConfigFileName: string
}

type GetDataArrayRequest = GetRequestArrayInterface<'offset'| 'limit', number>

type PendingBonusRequest = GetRequestArrayInterface<'bonus_type'| 'txn_status_type', string>

type CashierBalancesRequest = GetRequestArrayInterface<'recalculate_coin_criteria', boolean>

type ResposibleGamingRequest = GetRequestArrayInterface<'info_of', string>

type PokerSchoolQuizRequest = GetRequestArrayInterface<'quizId', string>

type MyRewardsStoreProductsRequest = GetRequestArrayInterface<'category_key' | 'offset'| 'limit', number | string>

type MyRewardsStoreAddressModalStatesRequest = GetRequestArrayInterface<'type', string>

type MyRewardsHistoryTransactionsRequest = GetRequestArrayInterface<'txn_type' | 'offset'| 'limit', number | string>

type ReferralTransactionRequest = GetRequestArrayInterface<'txn_period' | 'offset'| 'limit', number | string>

type ReferralListRequest = GetRequestArrayInterface< 'sort_by' | 'offset'| 'limit', number | string>

type AppBannerRequest = GetRequestArrayInterface< 'app_type' | 'banner_category', number | Array<number>>

type UserTicketsRequest = GetRequestArrayInterface<'type' | 'offset'| 'limit' | 'sub_type' | 'ticket_type', number | string>

type PersonalisedTargetTicketsRequest = GetRequestArrayInterface<'type' | 'offset'| 'limit' | 'sub_type' | 'ticket_source', number | string>

type SchoolCourseDetailsRequest = GetRequestArrayInterface<'courseId', string>

type SchoolChapterDetailsRequest = GetRequestArrayInterface<'chapterId', string>

type SchoolVideoRatingRequest = GetRequestArrayInterface<'videoId', string>

type OfflineTournamentRegStatusRequest = GetRequestArrayInterface<'tournament_id', string>

type ActiveLeaderboardsRequest = GetRequestArrayInterface<'contains_type', string>

type TransformResponseType = (...args) => ObjectInterface



interface PostResponsibleGamingDataRequest {
  cash_table_limit?: number
  ofc_table_limit ?: number
  poker_break?: string
  custom_date?: string
  poker_break_revert?: boolean
  operation_type?: 'increase' | 'decrease'
  daily_amt_limit?: number
  declaration_form?: boolean
  otp: string
  app_instance_id: string
  ga_client_id: string

}

interface PostRaisePayload {
  request_messg: string
  app_instance_id: string
  ga_client_id: string
}
