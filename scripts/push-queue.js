// Polls Skryrun push queue and processes pending items
// Runs on an interval while the module is connected

import { SkryrunApiClient } from './api-client.js'
import { pushEntityToJournal } from './journal-push.js'
import { pushEncounterToFoundry } from './encounter-push.js'

export class PushQueuePoller {
  constructor(token, panel) {
    this.client = new SkryrunApiClient(
      token,
      game.settings.get('skryrun', 'apiBase')
    )
    this.panel = panel
    this.intervalId = null
    this.processing = false
  }

  start() {
    const intervalMs =
      (game.settings.get('skryrun', 'pollInterval') || 15) * 1000
    this.intervalId = setInterval(() => this.poll(), intervalMs)
    // Run immediately on start
    this.poll()
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId)
      this.intervalId = null
    }
  }

  async poll() {
    if (this.processing) return  // don't overlap

    try {
      this.processing = true
      const { items } = await this.client.getPushQueue()

      if (!items || items.length === 0) return

      for (const item of items) {
        await this.processItem(item)
      }
    } catch (err) {
      if (err.message === 'SKRYRUN_AUTH_FAILED') {
        ui.notifications.error('Skryrun | Token expired. Reconnect in Module Settings.')
        this.stop()
      }
      // Other errors: silent — try again next poll
    } finally {
      this.processing = false
    }
  }

  async processItem(item) {
    try {
      if (item.item_type === 'entity') {
        const result = await pushEntityToJournal(this.client, item.entity_id)
        await this.client.recordJournalSync(
          item.entity_id,
          result.foundryDocumentId
        )
        await this.client.markQueueItemDone(item.id)
        if (this.panel) {
          this.panel.addRecentPush(result.title, 'entity')
        }
        ui.notifications.info(
          `Skryrun | "${result.title}" added to Foundry journal.`
        )
      } else if (item.item_type === 'encounter') {
        const result = await pushEncounterToFoundry(this.client, item.encounter_id)
        await this.client.recordEncounterSync(
          item.encounter_id,
          result.foundryCombatId,
          result.actorMap
        )
        await this.client.markQueueItemDone(item.id)
        if (this.panel) {
          this.panel.addRecentPush(result.title, 'encounter')
        }
        ui.notifications.info(
          `Skryrun | Encounter "${result.title}" sent to Foundry.`
        )
      }
    } catch (err) {
      await this.client.markQueueItemError(item.id, err.message)
      ui.notifications.warn(
        `Skryrun | Failed to push item: ${err.message}`
      )
    }
  }
}
