const puppeteer = require('puppeteer')
const fs = require('fs')
const path = require('path')

;(async () => {
  const url =
    process.env.ENV === 'prod'
      ? 'https://dashboard.pokerbaazi.com/login-mobile-number'
      : 'https://dashboard.alphabetabox.com/login-mobile-number'

  // Launch Puppeteer browser
  const browser = await puppeteer.launch({
    headless: false, // Set to true to hide the browser
    defaultViewport: null,
    args: ['--start-maximized'],
    userDataDir: '../puppeteer-user-session'
  })

  const page = await browser.newPage()

  // Enable request interception to monitor API calls
  await page.setRequestInterception(true)

  let authToken = null

  page.on('request', (request) => {
    request.continue()
  })

  page.on('response', async (response) => {
    const requestUrl = response.url()

    // Check if the API call is the 'balances' endpoint
    if (requestUrl.includes('/balances')) {
      const headers = response.request().headers()
      if (headers.authorization) {
        authToken = headers.authorization
        console.log(`Authorization Token: ${authToken}`)
        if (authToken) {
          const tokenValue = authToken.split(' ')[1]
          // Write token to token.js
          const filePath = path.resolve(__dirname, './app/config/token.ts')
          const tokenContent = `export const API_TOKEN = '${tokenValue}'`

          try {
            fs.writeFileSync(filePath, tokenContent, 'utf8')
            console.log(`Token written to ${filePath}`)
          } catch (error) {
            console.error(`Error writing token to file: ${error.message}`)
          }
        }
      }
    }
  })

  // Navigate to the URL
  await page.goto(url)

  console.log('Please log in manually.')

  // Wait for the "Total Balance" text to appear after login
  await page.waitForSelector('text=Total balance', { timeout: 600000 }) // Wait up to 10 minutes

  console.log('"Total balance" detected. Listening for the balances API call.')

  if (authToken) {
    console.log('Authorization token successfully captured.')
  } else {
    console.log('Authorization token not found. Ensure the API call occurred.')
  }

  // Close the browser
  await browser.close()
})()
