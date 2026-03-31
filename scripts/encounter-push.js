// Creates Foundry Actors from Skryrun encounter deck entries
// and sets up a Combat encounter with those actors

export async function pushEncounterToFoundry(client, encounterId) {
  // 1. Fetch encounter from Skryrun
  const { encounter } = await client.getEncounterContent(encounterId)

  // 2. Get or create actor folder
  const folderName = game.settings.get('skryrun', 'actorFolder')
  const folder = await getOrCreateFolder(folderName, 'Actor')

  // 3. Create or update actors for each deck entry
  const actorMap = []

  for (const entry of encounter.deck) {
    const actorData = buildActorData(entry, folder.id)

    // Check if actor already exists (by skryrun.entityId flag)
    const existing = entry.entity_id
      ? game.actors.find(a => a.getFlag('skryrun', 'entityId') === entry.entity_id)
      : null

    let actor
    if (existing) {
      await existing.update(actorData)
      actor = existing
    } else {
      actor = await Actor.create(actorData)
    }

    actorMap.push({
      deck_entry_id: entry.id,
      entity_id: entry.entity_id ?? null,
      foundry_actor_id: actor.id,
    })
  }

  // 4. Return — GM starts combat manually in Foundry
  //    (don't auto-start combat — let GM control the table)

  return {
    foundryCombatId: null,  // no auto-combat creation in v1
    actorMap,
    title: encounter.title || 'Encounter',
  }
}

function buildActorData(entry, folderId) {
  // Build system-agnostic actor data
  // For D&D 5e, this should map to the dnd5e Actor schema
  // For other systems, create a basic actor with description

  const baseData = {
    name: entry.name,
    folder: folderId,
    img: entry.portrait_url || 'icons/svg/mystery-man.svg',
    flags: {
      skryrun: {
        entityId: entry.entity_id,
        deckEntryId: entry.id,
        syncedAt: new Date().toISOString(),
      }
    }
  }

  // System-specific stat block mapping
  const systemId = game.system.id

  if (systemId === 'dnd5e') {
    return {
      ...baseData,
      type: 'npc',
      system: {
        attributes: {
          hp: {
            value: entry.hp ?? 10,
            max: entry.hp ?? 10,
          },
          ac: { value: entry.difficulty ?? 10 },
        },
        details: {
          cr: entry.tier ?? 1,
          biography: { value: entry.description ?? '' },
        }
      }
    }
  }

  // Generic fallback for unsupported systems
  return {
    ...baseData,
    type: 'npc',
    // Store raw stats in the notes/biography field
    system: {
      details: {
        biography: {
          value: `
            <p><strong>HP:</strong> ${entry.hp ?? '?'}</p>
            <p><strong>Attack:</strong> ${entry.attack_bonus ?? '?'}</p>
            <p><strong>Damage:</strong> ${entry.damage ?? '?'}</p>
            <p><strong>Tactics:</strong> ${entry.tactics_note ?? ''}</p>
          `
        }
      }
    }
  }
}

async function getOrCreateFolder(name, documentType) {
  const existing = game.folders.find(
    f => f.name === name && f.type === documentType
  )
  if (existing) return existing

  return Folder.create({
    name,
    type: documentType,
    color: '#8B6914',
  })
}
