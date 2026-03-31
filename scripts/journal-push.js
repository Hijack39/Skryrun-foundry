// Creates or updates a Foundry JournalEntry from Skryrun entity content

export async function pushEntityToJournal(client, entityId) {
  // 1. Fetch entity content from Skryrun
  const { entity } = await client.getEntityContent(entityId)

  // 2. Get or create the journal folder
  const folderName = game.settings.get('skryrun', 'journalFolder')
  const folder = await getOrCreateFolder(folderName, 'JournalEntry')

  // 3. Build journal entry data
  const entryData = {
    name: entity.title,
    folder: folder.id,
    content: entity.body_html || '',
    // Store Skryrun entity ID in flags for future updates
    flags: {
      skryrun: {
        entityId: entity.id,
        entityType: entity.type,
        syncedAt: new Date().toISOString(),
      }
    }
  }

  // 4. Check if we already have a journal entry for this entity
  //    (look for existing entry with matching skryrun.entityId flag)
  const existing = game.journal.find(
    j => j.getFlag('skryrun', 'entityId') === entity.id
  )

  let journalEntry
  if (existing) {
    // Update existing entry
    await existing.update({ content: entryData.content })
    journalEntry = existing
  } else {
    // Create new entry
    journalEntry = await JournalEntry.create(entryData)
  }

  // 5. Add portrait as a journal page if portrait_url exists
  if (entity.portrait_url) {
    const pages = journalEntry.pages.contents
    const existingImagePage = pages.find(
      p => p.getFlag('skryrun', 'isPortrait')
    )
    if (!existingImagePage) {
      await journalEntry.createEmbeddedDocuments('JournalEntryPage', [{
        name: `${entity.title} — Portrait`,
        type: 'image',
        src: entity.portrait_url,
        flags: { skryrun: { isPortrait: true } }
      }])
    }
  }

  return {
    foundryDocumentId: journalEntry.id,
    title: entity.title,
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
    color: '#8B6914',  // Skryrun gold
  })
}
