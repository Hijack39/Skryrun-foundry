// Single file for all Skryrún API communication
// Every fetch goes through here — makes token injection and error
// handling consistent

export class SkryrunApiClient {
  constructor(token, apiBase = 'https://skryrun.com') {
    this.token = token
    this.apiBase = apiBase
  }

  async request(path, options = {}) {
    const url = `${this.apiBase}${path}`
    const response = await fetch(url, {
      ...options,
      headers: {
        'Authorization': `Bearer ${this.token}`,
        'Content-Type': 'application/json',
        ...options.headers,
      }
    })

    if (response.status === 401) {
      throw new Error('SKRYRUN_AUTH_FAILED')
    }
    if (!response.ok) {
      const text = await response.text()
      throw new Error(`Skryrun API error ${response.status}: ${text}`)
    }

    return response.json()
  }

  async validate() {
    return this.request('/api/integrations/foundry/validate')
  }

  async getPushQueue() {
    return this.request('/api/integrations/foundry/push-queue')
  }

  async markQueueItemDone(itemId) {
    return this.request(`/api/integrations/foundry/push-queue/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'done' })
    })
  }

  async markQueueItemError(itemId, errorMsg) {
    return this.request(`/api/integrations/foundry/push-queue/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'error', error_msg: errorMsg })
    })
  }

  async getEntityContent(entityId) {
    return this.request(`/api/integrations/foundry/entity/${entityId}`)
  }

  async getEncounterContent(encounterId) {
    return this.request(`/api/integrations/foundry/encounter/${encounterId}`)
  }

  async recordJournalSync(entityId, foundryDocumentId) {
    return this.request('/api/integrations/foundry/journal-sync', {
      method: 'POST',
      body: JSON.stringify({
        entity_id: entityId,
        foundry_document_id: foundryDocumentId,
        foundry_document_type: 'JournalEntry',
      })
    })
  }

  async recordEncounterSync(encounterId, foundryCombatId, actorMap) {
    return this.request('/api/integrations/foundry/encounter-sync', {
      method: 'POST',
      body: JSON.stringify({
        encounter_id: encounterId,
        foundry_combat_id: foundryCombatId,
        actor_map: actorMap,
      })
    })
  }
}
