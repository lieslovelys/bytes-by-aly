import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const deployConfigPath = resolve('.wrangler/deploy/config.json')
const hadDeployConfig = existsSync(deployConfigPath)
const prevDeployConfig = hadDeployConfig ? readFileSync(deployConfigPath, 'utf8') : null

try {
  if (hadDeployConfig) {
    writeFileSync(
      deployConfigPath,
      JSON.stringify({ configPath: '../../wrangler.pages.jsonc', auxiliaryWorkers: [] }),
    )
  }

  const wranglerBin = resolve(
    'node_modules',
    '.bin',
    process.platform === 'win32' ? 'wrangler.cmd' : 'wrangler',
  )

  execFileSync(
    wranglerBin,
    [
      'pages',
      'deploy',
      'dist/client',
      '--project-name=bytes-by-aly',
      '--branch=main',
      '--commit-dirty=true',
    ],
    { stdio: 'inherit', shell: process.platform === 'win32' },
  )
} finally {
  if (hadDeployConfig && prevDeployConfig !== null) {
    writeFileSync(deployConfigPath, prevDeployConfig)
  }
}
