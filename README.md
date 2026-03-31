# Skryrun — Foundry VTT Module

Connect your [Skryrun](https://skryrun.com) worldbuilding campaign to Foundry VTT. Push NPCs, lore articles, and encounters directly from Skryrun into your Foundry world.

## Installation

### From Foundry Package Registry (recommended)

1. In Foundry VTT, go to **Add-on Modules** → **Install Module**
2. Search for **Skryrun** or paste the manifest URL:
   ```
   https://github.com/Hijack39/skryrun-foundry/releases/latest/download/module.json
   ```
3. Click **Install**

### Manual Installation

1. Download the latest `skryrun-foundry.zip` from [GitHub Releases](https://github.com/Hijack39/skryrun-foundry/releases)
2. Extract to your Foundry `Data/modules/skryrun/` directory
3. Restart Foundry and enable the module in your world

## Setup

1. In your [Skryrun dashboard](https://skryrun.com), go to **World Settings → Integrations**
2. Generate a **Foundry API Token**
3. In Foundry, go to **Game Settings → Module Settings → Skryrun**
4. Paste your API token and save
5. Foundry will reload and connect to your Skryrun world

## Usage

Once connected, you can push content from Skryrun to Foundry:

- **Lore articles / NPCs** — Click "Send to Foundry" on any entity in Skryrun. A JournalEntry is created in the configured folder.
- **Encounters** — Click "Send to Foundry" on an encounter. Actors are created for each deck entry in the configured actor folder.

The module checks for new items every 15 seconds (configurable). You'll see a Foundry notification when content arrives.

## Module Settings

| Setting | Description | Default |
|---------|-------------|---------|
| API Token | Your Skryrun integration token | — |
| Skryrun API URL | Leave as default unless self-hosting | `https://skryrun.com` |
| Journal Folder | Foundry folder for lore articles | `Skryrun World Lore` |
| Actor Folder | Foundry folder for NPCs | `Skryrun NPCs` |
| Sync Check Interval | Seconds between push queue checks | `15` |

## System Compatibility

| Game System | Support |
|-------------|---------|
| D&D 5e (`dnd5e`) | Full — HP, AC, CR mapped to system fields |
| All others | Generic — stats placed in biography HTML |

## Requirements

- Foundry VTT v11 or later (verified on v12)
- Active Skryrun account with Foundry integration enabled

## Support

- Issues: [github.com/Hijack39/skryrun-foundry/issues](https://github.com/Hijack39/skryrun-foundry/issues)
- Email: support@skryrun.com
- Skryrun dashboard: [skryrun.com](https://skryrun.com)
