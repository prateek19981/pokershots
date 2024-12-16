module.exports = api => {
  api.cache(false)

  const aliases = {
    '@poker-shots/app': './app',
    '@poker-shots/components': './app/components',
    '@poker-shots/config': './app/config',
    "@poker-shots/navigation": './app/navigation',
    "@poker-shots/services": './app/services',
    '@poker-shots/screens': './app/screens',
    "@poker-shots/theme": './app/theme',
    '@poker-shots/utils': './app/utils',
    '@poker-shots/constants': './app/constants',
    '@poker-shots/assets': './app/assets',
    '@poker-shots/types': './app/types',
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
