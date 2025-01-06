import inquirer from 'inquirer'
import { exec } from 'child_process'
import fs from 'fs'
import path from 'path'
import chalk from 'chalk'
import semver from 'semver'

const COMMIT_MSG = 'BUILD: Publish package $PACKAGE$ version $VERSION$'

process.env.VISUAL = 'nano'
process.env.EDITOR = 'nano'

let config = null
let packageName = ''
const isRelease = true

const trimOutput = function (output) {
  return output.replace(/^\s+|\s+$/g, '')
}
const ignoreStdErrors = ['Everything up-to-date', 'new tag', 'Create pull request', 'Switched to branch', 'Already on']

const regex = new RegExp(ignoreStdErrors.reduce((acc, current) => `${acc}|${current}`, '').substr(1))

const execCommand = function (command) {
  return new Promise((resolve, reject) => {
    exec(command, (err, stdout, stderr) => {
      if (err) {
        console.error(`Error executing command: ${err.message}`)
        reject(err)
        return
      }
      if (stderr) {
        if (regex.test(stderr)) {
          resolve(stdout)
        } else {
          console.error(`stderr: ${stderr}`)
          reject(stderr)
        }
        return
      }
      resolve(stdout)
    })
  })
}
let __dirname = path.dirname('.')
let currentFolderName = 'pokerbaazi-pokershots'
const packageFile = path.resolve(__dirname, './package.json')
const packageLock = path.resolve(__dirname, './package-lock.json')
const historyFile = path.resolve(__dirname, './history.json')

const refreshFile = function (file, json) {
  return new Promise((resolve, reject) => {
    fs.writeFile(file, JSON.stringify(json, null, '  ') + '\n', (err) => {
      if (err) {
        console.error(`Could not save ${file} file!`)
        reject(err)
      } else {
        resolve(true)
      }
    })
  })
}

function welcomeUser() {
  console.log(chalk.green('DEPLOY NPM Package'))
  console.log('')
}

async function explainUser() {
  console.log('')
  console.log('  1) Collect information about a new release (version and changes)')
  console.log('  2) Save release info: package.json, package-lock.json, history.json')
  console.log('  3) Commit and push release info to an application repository')
  console.log('  4) Build pipeline will be triggered automatically by this commit')
  console.log('')
}

async function ensureFiles(files) {
  return Promise.all(
    Object.keys(files).map(
      (fileName) =>
        new Promise((resolve, reject) => {
          const fileContents = files[fileName]
          fs.access(fileName, fs.W_OK, (err) => {
            if (err) {
              if (err.code === 'ENOENT' && err.errno === -2) {
                if (fileContents) {
                  fs.writeFile(fileName, fileContents, (err) => {
                    if (err) {
                      console.error(`Could not create ${fileName} file!`)
                      reject(err)
                    } else {
                      resolve(true)
                    }
                  })
                } else {
                  console.error(`Could not open ${fileName} file for write!`)
                  reject(err)
                }
              }
            } else {
              resolve(true)
            }
          })
        })
    )
  )
}

async function enquireUser() {
  const currentBranch = trimOutput(await execCommand('git branch --show-current'))
  const packageJson = JSON.parse(fs.readFileSync(packageFile, 'utf8'))
  const historyJson = JSON.parse(fs.readFileSync(historyFile, 'utf8'))
  packageName = packageJson.name
  const changesList = []

  config = await inquirer.prompt([
    {
      type: 'list',
      name: 'type',
      message: 'Who is this deployment intended for?',
      choices: [{ value: 'release', name: 'Release - Goes to end users, production-ready build', short: chalk.red('Release') }]
    },
    {
      type: 'input',
      name: 'version',
      message: 'What will be the deployed app version?',
      default: () => semver.inc(packageJson.version, 'patch'),
      validate: (value) => {
        const versionExists = historyJson.findIndex((item) => item.version.replace(/\+.+$/, '') === value) >= 0
        return versionExists ? `Version ${value} has already been deployed!` : true
      }
    },
    {
      type: 'editor',
      name: 'changes',
      message: 'What are the changes introduced by this update?\n\n',
      default: () => {
        console.log('') // Adds a line break
        return 'Performance improvements & bug fixes'
      },
      filter: (text) => {
        const list = text
          .trim()
          .split('\n')
          .map((line) => line.trim())
        changesList.push(...list)
        return list
      },
      suffix:
        '  Now, please enter the list of changes/features introduced by this update.\n' +
        "  You can paste multiline text from the clipboard - it'll format correctly.\n" +
        '  To finish editing press CTRL+X, SHIFT+Y and then ENTER.\n\n '
    },
    {
      type: 'confirm',
      name: 'confirm',
      default: () => {
        console.log('')
        changesList.forEach((line) => console.log(chalk.green('  #'), line))
        console.log('')
        return false
      },
      message: chalk.red.bold('ATTENTION!') + ' Everything is ready to start deployment! Confirm?'
    }
  ])

  console.log('')
}

async function saveChanges() {
  if (config.confirm) {
    const time = new Date().toISOString()
    const packageFileJson = JSON.parse(fs.readFileSync(packageFile, 'utf8'))
    const packageLockJson = JSON.parse(fs.readFileSync(packageLock, 'utf8'))
    const historyFileJson = JSON.parse(fs.readFileSync(historyFile, 'utf8'))

    const deployedVersion = config.version
    packageFileJson.version = deployedVersion
    packageLockJson.version = deployedVersion
    packageLockJson.packages[''].version = deployedVersion

    const update = {
      time,
      version: deployedVersion,
      changes: config.changes
    }
    const updatedHistoryJson = historyFileJson.filter((historyItem) => historyItem.version.includes('release'))
    updatedHistoryJson.unshift(update)

    await refreshFile(historyFile, updatedHistoryJson)
    await refreshFile(packageLock, packageLockJson)
    await refreshFile(packageFile, packageFileJson)

    const progressFeedback = setInterval(() => process.stdout.write('.'), 1000)

    process.stdout.write(chalk.bold('  Working, please wait '))
    const deployedTag = 'version-' + deployedVersion + '_' + currentFolderName + (await execCommand('git add .'))
    await execCommand(`git commit --no-verify -m '${COMMIT_MSG.replace('$PACKAGE$', packageName).replace('$VERSION$', deployedVersion)}'`)
    if (isRelease) {
      await execCommand(`git tag -a ${deployedTag} -m ${config.changes.reduce((res, change) => `${res}' * ${change}\n'`, '')}`)
      await execCommand(`git push origin ${deployedTag}`)
    }
    await execCommand('git push --no-verify')
    process.stdout.write('' + chalk.bold.green('Done!'))
    clearInterval(progressFeedback)
  }
  return true
}

welcomeUser()
ensureFiles({
  [packageFile]: null,
  [packageLock]: null,
  [historyFile]: '[]'
})
  .then(async () => {
    await explainUser()
    await enquireUser()
    await saveChanges()
    process.exit(0)
  })
  .catch(() => {
    process.exit(0)
  })
