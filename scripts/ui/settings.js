// Registers Foundry module settings (appears in Module Settings UI)

export function registerSettings() {
  game.settings.register('skryrun', 'apiToken', {
    name: 'API Token',
    hint: 'Generate this token in your Skryrún dashboard under World Settings → Integrations.',
    scope: 'world',      // stored per Foundry world, not per user
    config: true,
    type: String,
    default: '',
    onChange: () => window.location.reload()  // reconnect on token change
  })

  game.settings.register('skryrun', 'apiBase', {
    name: 'Skryrún API URL',
    hint: 'Leave as default unless you are self-hosting Skryrún.',
    scope: 'world',
    config: true,
    type: String,
    default: 'https://skryrun.com'
  })

  game.settings.register('skryrun', 'journalFolder', {
    name: 'Journal Folder',
    hint: 'Name of the Foundry journal folder to put Skryrún articles in. Created automatically if it does not exist.',
    scope: 'world',
    config: true,
    type: String,
    default: 'Skryrún World Lore'
  })

  game.settings.register('skryrun', 'actorFolder', {
    name: 'Actor Folder',
    hint: 'Name of the Foundry actor folder to put Skryrún NPCs in.',
    scope: 'world',
    config: true,
    type: String,
    default: 'Skryrún NPCs'
  })

  game.settings.register('skryrun', 'pollInterval', {
    name: 'Sync Check Interval (seconds)',
    hint: 'How often to check for items queued to push from Skryrún. Default: 15 seconds.',
    scope: 'world',
    config: true,
    type: Number,
    default: 15,
    range: { min: 5, max: 60, step: 5 }
  })
}
