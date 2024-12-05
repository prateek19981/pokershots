import { Image, Platform } from 'react-native'
import { AccessibilityInfo, Dimensions, I18nManager, NativeModules, StatusBar } from 'react-native'
import { initialWindowMetrics } from 'react-native-safe-area-context'
import { isNumber } from '@baazi-games/js-common-utils'
import * as DeviceInfo from 'expo-device'

export const getSource = (image) => {
  if (Platform.OS === 'web') {
    return ({ uri: image, isLocal: true })
  }
  return ({ uri: Image.resolveAssetSource(image).uri, isLocal: true })
}
export const getRemoteSource = (image) => ({ uri: image })


const orientations = {
    PORTRAIT: 'portrait',
    LANDSCAPE: 'landscape',
}

const STATUSBAR_DYNAMIC_ISLAND_HEIGHT = 54;

const isAndroid = Platform.OS === 'android'
const isIOS = Platform.OS === 'ios'
const isWeb = Platform.OS === 'web'
const BuildConfig = NativeModules.BuildConfig

let isTablet: boolean
let statusBarHeight: number
let screenHeight = Dimensions.get('screen').height
let screenWidth = Dimensions.get('screen').width
let windowHeight = Dimensions.get('window').height
let windowWidth = Dimensions.get('window').width

if (screenHeight < screenWidth) {
    [screenHeight, screenWidth] = [screenWidth, screenHeight]
}

if (windowHeight < windowWidth) {
    [windowHeight, windowWidth] = [windowWidth, windowHeight]
}

const baseTableWidth = 375
const baseScreenWidth = 360
const baseTableHeight = 553
const baseTableRatio = baseTableWidth / baseTableHeight
const verticalScreenRatio = screenHeight / baseTableHeight
const horizontalTableRatio = screenWidth / baseTableWidth
const horizontalScreenRatio = screenWidth / baseScreenWidth

let insetTop = 0
let insetBottom = 0
let tableShift = 0
let tableShiftHorizontal = 0
let tableWidth = 0
let tableHeight = 0
let tableRatio = 0
let tableScale = 0
let tableTabsTop = 0

function setStatusBarHeight() {

    const STATUSBAR_DEFAULT_HEIGHT = 20;

    const STATUSBAR_X_HEIGHT = 44;
    const STATUSBAR_IP12_HEIGHT = 47;
    const STATUSBAR_IP12MAX_HEIGHT = 47;

    const X_WIDTH = 375;
    const X_HEIGHT = 812;

    const XSMAX_WIDTH = 414;
    const XSMAX_HEIGHT = 896;

    const IP12_WIDTH = 390;
    const IP12_HEIGHT = 844;

    const IP12MAX_WIDTH = 428;
    const IP12MAX_HEIGHT = 926;

    statusBarHeight = isIOS ? STATUSBAR_DEFAULT_HEIGHT : StatusBar.currentHeight
    if (isIOS && !Platform['isPad'] && !Platform['isTVOS']) {
        if (windowWidth === X_WIDTH && windowHeight === X_HEIGHT) {
            statusBarHeight = STATUSBAR_X_HEIGHT;
        } else if (windowWidth === XSMAX_WIDTH && windowHeight === XSMAX_HEIGHT) {
            statusBarHeight = STATUSBAR_X_HEIGHT;
        } else if (windowWidth === IP12_WIDTH && windowHeight === IP12_HEIGHT) {
            statusBarHeight = STATUSBAR_IP12_HEIGHT;
        } else if (windowWidth === IP12MAX_WIDTH && windowHeight === IP12MAX_HEIGHT) {
            statusBarHeight = STATUSBAR_IP12MAX_HEIGHT;
        } else if (false) { // DeviceInfo.hasDynamicIsland()
            statusBarHeight = STATUSBAR_DYNAMIC_ISLAND_HEIGHT;
        }
    }
}

function getAspectRatio() {
    return screenWidth < screenHeight
        ? screenHeight / screenWidth
        : screenWidth / screenHeight
}

const getSystemName = (): string | null => {
    try {
        return DeviceInfo.osName
    } catch (e) {
        return "NOT_FOUND"
    }
}

const getSystemVersion = (): string | null => {
    try {
        return DeviceInfo.osVersion
    } catch (e) {
        return "NOT_FOUND"
    }
}

const getManufacturer = (): string | null => {
    try {
        return DeviceInfo.manufacturer
    } catch (e) {
        return "NOT_FOUND"
    }
}

const getBrand = (): string | null => {
    try {
        return DeviceInfo.brand
    } catch (e) {
        return "NOT_FOUND"
    }
}

const getOSBuildId = (): string | null => {
    try {
        return DeviceInfo.osBuildId
    } catch (e) {
        return "NOT_FOUND"
    }
}

const getModel = (): string | null => {
    try {
        return DeviceInfo.modelName
    } catch (e) {
        return "NOT_FOUND"
    }
}

const getUniqueId = (): string | null => {
    try {
        return DeviceInfo.osInternalBuildId
    } catch (e) {
        return "NOT_FOUND"
    }
}

const getAppType = (): number => {
    try {
        if (BuildConfig.APP_TYPE === 'free') {
            switch (Platform.OS) {
                case "ios":
                    return 16
                case "android":
                    return 17
                default:
                    return 20
            }
        } else if (BuildConfig.APP_TYPE === 'school') {
            switch (Platform.OS) {
                case "ios":
                    return 27
                case "android":
                    return 28
                default:
                    return 29
            }
        } else {
            switch (Platform.OS) {
                case "ios":
                    return 12
                case "android":
                    return 13
                default:
                    return 14
            }
        }
    } catch (e) {
        return 14
    }
}

const getDefaultAppType = (): number => {
  if (BuildConfig.APP_TYPE === 'free') {
    return 20
  } else if (BuildConfig.APP_TYPE === 'school') {
    return 29
  } else {
    return 14
  }
}

const getAppGroupType = (): number => {
  if (BuildConfig.APP_TYPE === 'free') {
    return 3
  } else if (BuildConfig.APP_TYPE === 'school') {
    return 2
  }
  return 1
}

function isIphoneX() {
    return isIOS && !Platform['isPad'] && !Platform['isTVOS'] && (screenHeight >= 812 || screenWidth >= 812)
}

function getOrientation(height: number, width: number) {
    return width < height ? orientations.PORTRAIT : orientations.LANDSCAPE
}

function initializeTable() {
    const tableHeaderHeight = 60
    const tableFooterHeight = 60
    const safeHeight = isTablet ? 140 : 40

    insetTop = initialWindowMetrics?.insets?.top || 0
    insetBottom = initialWindowMetrics?.insets?.bottom || 0

    const availableHeight = screenHeight - insetTop - insetBottom - tableHeaderHeight - tableFooterHeight

    tableWidth = screenWidth
    tableHeight = screenWidth / baseTableRatio
    if (tableHeight > (availableHeight - safeHeight)) {
        tableHeight = (availableHeight - safeHeight)
        tableWidth = tableHeight * baseTableRatio
    }
    tableRatio = baseTableRatio
    tableScale = tableHeight / baseTableHeight
    tableShift = insetTop + tableHeaderHeight + availableHeight / 2 - tableHeight / 2
    tableShiftHorizontal = (screenWidth - tableWidth) / 2
    tableTabsTop = isAndroid ? (insetTop || StatusBar.currentHeight * tableScale) : insetTop
}

export function updateConstants(dimensions: any) {
    screenHeight = dimensions.screen.height
    screenWidth = dimensions.screen.width
    windowWidth = dimensions.window.width
    windowHeight = dimensions.window.height
}

isTablet = Platform['isPad'] || (getAspectRatio() < 1.6 && Math.max(screenWidth, screenHeight) >= 900)

const accessibility = { isScreenReaderEnabled: false }

function handleScreenReaderChanged(isScreenReaderEnabled) {
    accessibility.isScreenReaderEnabled = isScreenReaderEnabled as boolean
}

function setAccessibility() {
    AccessibilityInfo.isScreenReaderEnabled().then(isScreenReaderEnabled => {
        accessibility.isScreenReaderEnabled = isScreenReaderEnabled
    })
}

export const Device = {
    orientations,
    isWeb,
    isAndroid,
    isIOS,
    isRTL: I18nManager.isRTL,

    getAndroidVersion: () => { return isAndroid ? parseInt(Platform.Version as string, 10) : undefined },

    get insetTop() { return insetTop },
    get insetBottom() { return insetBottom },
    get tableShift() { return tableShift },
    get tableShiftHorizontal() { return tableShiftHorizontal },
    get tableWidth() { return tableWidth },
    get tableHeight() { return tableHeight },
    get tableRatio() { return tableRatio },
    get tableScale() { return tableScale },

    get accessibility() { return accessibility },
    get orientation() { return getOrientation(screenHeight, screenWidth) },
    get isLandscape() { return getOrientation(screenHeight, screenWidth) === orientations.LANDSCAPE },
    get screenWidth() { return screenWidth },
    get screenHeight() { return screenHeight },
    get windowWidth() { return windowWidth },
    get windowHeight() { return windowHeight },
    get isSmallScreen() { return screenWidth <= 340 },
    get isShortScreen() { return screenHeight <= 600 },
    get screenAspectRatio() { return getAspectRatio() },
    get isTablet() { return isTablet },
    get tabBarHeight() { return 55 },
    set isTablet(value: boolean) { isTablet = value },
    get statusBarHeight() { return statusBarHeight },
    get appType() { return getAppType() },
    get appGroupType() { return getAppGroupType() },
    get defaultAppType() { return getDefaultAppType() },
    get uniqueId() { return getUniqueId() },
    get model() { return getModel() },
    get systemName() { return getSystemName() },
    get systemVersion() { return getSystemVersion() },
    get tableTabsTop() { return tableTabsTop },
    get manufacturer() { return getManufacturer() },
    get brand() { return getBrand() },
    get oSBuildId() { return getOSBuildId() },
    get OS() { return Platform.OS },
    getDeviceName: async() => {
        try {
            return DeviceInfo.deviceName
        } catch (e) {
            return ''
        }
    },

    // getIP: async() => {
    //     try {
    //         return await DeviceInfo.getIpAddress()
    //     } catch (e) {
    //         return ''
    //     }
    // },

    getSafeAreaInsets: () => {
        const orientation = getOrientation(screenHeight, screenWidth)
        return orientation === orientations.LANDSCAPE
            ? { left: 44, right: 44, bottom: 24, top: 0 }
            : { left: 0, right: 0, bottom: 34, top: 44 }
    },

    get isIphoneX() { return isIphoneX() },

    addDimensionsEventListener: (callback: any) => {
        Dimensions.addEventListener('change', callback)
    },

    removeDimensionsEventListener: (callback: any) => {
        Dimensions.removeEventListener('change', callback)
    },

    verticalScale: (value) => {
        return isNumber(value) ? verticalScreenRatio * value : value
    },

    horizontalScale: (value) => {
        return isNumber(value) ? horizontalTableRatio * value : value
    },

    horizontalScreenScale: (value) => {
        return isNumber(value) ? horizontalScreenRatio * value : value
    },

    get mode (): string {
        return BuildConfig.MODE
    },

    get isProd (): boolean {
        return BuildConfig.MODE === 'prod'
    },

    get isTest (): boolean {
        return BuildConfig.MODE === 'test'
    },

    get buildType (): string {
        return BuildConfig.BUILD_TYPE
    },

    get isDebug(): boolean {
        return BuildConfig.BUILD_TYPE === 'debug'
    },

    get isStaging(): boolean {
        return BuildConfig.BUILD_TYPE === 'staging'
    },

    get isRelease(): boolean {
        return BuildConfig.BUILD_TYPE === 'release'
    },

    get isFull(): boolean {
        return BuildConfig.APP_TYPE === 'full'
    },

    get isFree(): boolean {
        return BuildConfig.APP_TYPE === 'free'
    },

    get isSchool(): boolean {
        return BuildConfig.APP_TYPE === 'school'
    },

    get pusherAppKey(): string {
        return BuildConfig.PUSHER_APP_KEY || ''
    },

    get razorpayKey(): string {
        return BuildConfig.RAZORPAY_KEY || ''
    },

    get plotlineKey(): string {
        return BuildConfig.PLOTLINE_API_KEY || ''
    },

    get shieldSiteId(): string {
        return BuildConfig.SHIELD_SITE_ID || ''
    },

    get shieldScretKey(): string {
        return BuildConfig.SHIELD_SECRET_KEY || ''
    },

    get pokerConnectorDeviceParams(): any {
        return {
            MODEL: this.model,
            MANUFACTURER: this.manufacturer,
            BRAND: this.brand,
            OS: this.OS,
            SYSTEM_VERSION: this.systemVersion,
            OS_BUILD: this.oSBuildId,
            IS_DEBUG: this.isDebug
        }
    },

    get rafComponentHeight(): number {
        return (
            this.screenHeight -
            (this.isAndroid
                ? StatusBar.currentHeight + // Status bar height
                50 +
                StatusBar.currentHeight + // Status bar height
                // Tab height
                28
                : 44 + // Status bar height
                50 +
                44 + // Status bar height
                // Tab height
                32)
        )
    },

}

setAccessibility()

setStatusBarHeight()

initializeTable()

AccessibilityInfo.addEventListener('screenReaderChanged', handleScreenReaderChanged)

Dimensions.addEventListener('change', updateConstants)
