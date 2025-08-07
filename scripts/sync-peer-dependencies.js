#!/usr/bin/env node
/**
 * Sync Peer Dependencies Script
 *
 * - Moves shared dependencies from dependencies → peerDependencies
 * - Removes excluded packages from both dependencies and peerDependencies
 *
 * Run this script from within the @baazi-games/poker-shots directory
 */

const fs = require('fs')
const path = require('path')

const packagePath = path.resolve(__dirname, '../package.json')
const packageJson = require(packagePath)

// 1. Clear existing dependencies
packageJson.dependencies = {}

// 2. Define your custom peerDependencies
const customPeerDependencies = {
  '@baazi-games/js-api-services': '*',
  '@baazi-games/js-common-utils': '*',
  '@baazi-games/rn-components-swipe-modal': '*',
  '@baazi-games/rn-icomoon': '*',
  '@baazi-games/rn-utils-device': '*',
  '@baazi-games/rn-utils-images': '*',
  '@baazi-games/rn-utils-reanimated': '*',
  '@react-navigation/bottom-tabs': '*',
  '@react-navigation/material-top-tabs': '*',
  '@react-navigation/native': '*',
  '@react-navigation/native-stack': '*',
  '@rneui/base': '*',
  '@shopify/flash-list': '*',
  '@tanstack/react-query': '*',
  'axios': '*',
  'centrifuge': '*',
  'deprecated-react-native-prop-types': '*',
  'expo': '*',
  'expo-constants': '*',
  'expo-file-system': '*',
  'expo-font': '*',
  'expo-store-review': '*',
  'expo-updates': '*',
  'plotline-engage': '*',
  'react': '*',
  'react-dom': '*',
  'react-native': '*',
  'react-native-collapsible': '*',
  'react-native-gesture-handler': '*',
  'react-native-pager-view': '*',
  'react-native-reanimated': '*',
  'react-native-safe-area-context': '*',
  'react-native-screens': '*',
  'react-native-svg': '*',
  'react-native-tab-view': '*',
  'react-native-svg-charts': '*',
  'zustand': '*',
  'lottie-react-native': '*',
  '@gorhom/bottom-sheet': '*',
  '@gorhom/portal': '*',
  '@react-native-async-storage/async-storage': '*',
  'expo-haptics': '*',
  'react-native-device-info': '*',
  '@expo/config-plugins': '10.0.0',
  '@expo/metro-runtime': '5.0.4',
  '@expo/vector-icons': '14.1.0',
  'expo-modules-core': '2.3.13',
  'expo-linear-gradient': '14.1.4',
  'expo-device': '7.1.4',
  'immer': '10.1.1',
  'jwt-decode': '^4.0.0',
  'lottie-react': '^2.4.1',
  'lottie-web': '^5.12.2',
  'react-native-chart-kit': '6.12.0',
  'react-native-daterange-picker': '1.5.1',
  'react-native-draggable-flatlist': '4.0.1',
  'react-native-markdown-display': '7.0.2',
  'react-native-shadow-2': '7.1.1',
  'react-native-web': '0.20.0',
  '@dotlottie/react-player': '1.6.19',
  '@lottiefiles/dotlottie-react': '^0.13.4',
  'react-native-paper': '^5.13.1',
  'expo-clipboard': '7.1.4'
}

// 3. Replace existing peerDependencies
packageJson.peerDependencies = customPeerDependencies

// 4. Copy non-"*" versions to dependencies
Object.entries(customPeerDependencies).forEach(([pkg, version]) => {
  if (version !== '*') {
    packageJson.dependencies[pkg] = version
  }
})

// Write back to package.json
fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2), 'utf-8')
// // ✅ Hardcoded excluded packages
// const EXCLUDED_PACKAGES = [
//     "lottie-react"
// ];

// const PARENT_PATH = path.resolve(__dirname, '../../pokerbaazi-mobile-app/package.json')
// const CHILD_PATH = path.resolve(__dirname, '../package.json')

// // const parentPkg = JSON.parse(fs.readFileSync(PARENT_PATH, 'utf8'))
// const childPkg = JSON.parse(fs.readFileSync(CHILD_PATH, 'utf8'))

// // const parentDeps = parentPkg.dependencies || {}
// const childDeps = childPkg.dependencies || {}
// // const childPeerDeps = childPkg.peerDependencies || {}

// const updatedPeerDeps = {}
// const removedDeps = []
// const excludedRemoved = []

// 1. Remove explicitly excluded packages
// for (const pkg of EXCLUDED_PACKAGES) {
//   if (childDeps[pkg]) {
//     delete childDeps[pkg]
//     excludedRemoved.push(pkg)
//   }
//   if (childPeerDeps[pkg]) {
//     delete childPeerDeps[pkg]
//     excludedRemoved.push(pkg)
//   }
// }

// 2. Move shared deps from dependencies → peerDependencies
// for (const pkg of Object.keys(childDeps)) {
//   if (parentDeps[pkg]) {
//     updatedPeerDeps[pkg] = '~' + parentDeps[pkg].replace(/^[^0-9]*/, '')
//     removedDeps.push(pkg)
//     delete childDeps[pkg]
//   }
// }

// // 3. Preserve existing peerDeps already valid in parent
// for (const pkg of Object.keys(childPeerDeps)) {
//   if (parentDeps[pkg]) {
//     updatedPeerDeps[pkg] = '~' + parentDeps[pkg].replace(/^[^0-9]*/, '')
//   } else {
//     console.warn(`⚠️ Peer dep "${pkg}" not found in parent. Skipped.`)
//   }
// }

// 4. Alphabetically sort
// const sortObject = (obj) => Object.fromEntries(Object.entries(obj).sort(([a], [b]) => a.localeCompare(b)))

// childPkg.dependencies = sortObject(childDeps)
// childPkg.peerDependencies = sortObject(updatedPeerDeps)

// // 5. Write back to package.json
// fs.writeFileSync(CHILD_PATH, JSON.stringify(childPkg, null, 2))

// // 6. Logs
// console.log('✅ Synced peerDependencies from parent.')
// if (removedDeps.length) {
//   console.log('🧹 Moved to peerDependencies:', removedDeps.join(', '))
// }
// if (excludedRemoved.length) {
//   console.log('❌ Excluded and removed from package.json:', [...new Set(excludedRemoved)].join(', '))
// }
// if (!removedDeps.length && !excludedRemoved.length) {
//   console.log('ℹ️ No changes made to dependencies or peerDependencies.')
// }
