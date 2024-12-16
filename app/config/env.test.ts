const QA_SERVER: 'qa' | 'qa2' | 'qaofc' = 'qa'
const OFC_SERVER: 'qa' | 'qa2' | 'qaofc' = 'qaofc'

export const coreEnv = {

  // Authentication environment
  AUTH_ENV: 'qa',

  GAME_API_BASE_URL: `https://${QA_SERVER}main.alphabetabox.com`,
  API_BASE_URL: 'https://nxtgenapiqa.alphabetabox.com/pbshots',

  // FAQ url to be changed later on
  FAQ_BASE_URL: 'https://nxtgenapiqa.alphabetabox.com/pbshots',
 
  // Remote Assets URL
  REMOTE_ASSETS_URL: 'https://mobile.alphabetabox.com/assets/staging-test',
  REMOTE_ASSETS_URL_STAGING: 'https://mobile.alphabetabox.com/assets/staging-test',
 
  // M-SITE PAGES
  POKER_SHOTS_URL: 'https://pokershots-ui-pb-qa.alphabetabox.com/__SCREEN__?authToken=__AUTH_TOKEN__&userId=__USER_ID__',
 
  STATIC_IMAGE_CONFIG_BASE_URL: 'https://mobile.alphabetabox.com/config',

  ACCOUNT_API: 'https://nxtgenapiqa.alphabetabox.com/msc',

}
