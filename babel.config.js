module.exports = api => {
  api.cache(false)

  const aliases = {
    '@baazi-games/poker-shots/app': './app',
    '@baazi-games/poker-shots/components': './app/components',
    '@baazi-games/poker-shots/config': './app/config',
    "@baazi-games/poker-shots/navigation": './app/navigation',
    "@baazi-games/poker-shots/services": './app/services',
    '@baazi-games/poker-shots/screens': './app/screens',
    "@baazi-games/poker-shots/theme": './app/theme',
    '@baazi-games/poker-shots/utils': './app/utils',
    '@baazi-games/poker-shots/constants': './app/constants',
    '@baazi-games/poker-shots/assets': './app/assets',
  }

  const plugins = [
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-proposal-optional-catch-binding'],
    ['module-resolver', { alias: aliases }],
    'react-native-reanimated/plugin'
  ]

  return {
    presets: ['module:@react-native/babel-preset'],
    env: {
      production: {
        plugins: ['transform-remove-console'],
      },
    },
    plugins,
  }
}
