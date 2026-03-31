// main.js — Skryrun Foundry Module
// Registers settings, hooks, and initialises the module on Foundry ready

import { registerSettings } from './ui/settings.js'
import { SkryrunPanel } from './ui/skryrun-panel.js'
import { PushQueuePoller } from './push-queue.js'

let panel = null
let poller = null

Hooks.once('init', () => {
  registerSettings()
  console.log('Skryrun | Module initialised')
})

Hooks.once('ready', async () => {
  // Only activate if a token is configured
  const token = game.settings.get('skryrun', 'apiToken')
  if (!token) {
    console.log('Skryrun | No API token configured. Visit Module Settings to connect.')
    return
  }

  // Validate token against Skryrun API
  const valid = await validateToken(token)
  if (!valid) {
    ui.notifications.warn('Skryrun | API token is invalid or expired. Check Module Settings.')
    return
  }

  // Initialise panel and push queue poller
  panel = new SkryrunPanel()
  poller = new PushQueuePoller(token, panel)
  poller.start()

  console.log(`Skryrun | Connected to world: ${valid.world.name}`)
  ui.notifications.info(`Skryrun | Connected to "${valid.world.name}"`)
})

async function validateToken(token) {
  try {
    const response = await fetch(
      `${getApiBase()}/api/integrations/foundry/validate`,
      { headers: { 'Authorization': `Bearer ${token}` } }
    )
    if (!response.ok) return null
    return await response.json()
  } catch {
    return null
  }
}

function getApiBase() {
  return game.settings.get('skryrun', 'apiBase') || 'https://skryrun.com'
}
