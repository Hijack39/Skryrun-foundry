# Changelog

## [1.0.0] — 2026-03-31

### Added
- Initial release
- Module settings: API token, API base URL, journal folder, actor folder, poll interval
- Token validation against Skryrun API on world load
- Push queue poller: checks for pending items every 15 seconds (configurable)
- Journal push: creates or updates `JournalEntry` documents from Skryrun entities
  - Automatic folder creation with Skryrun gold colour
  - Portrait image added as a journal page when available
  - Duplicate prevention via `skryrun.entityId` flag
- Encounter push: creates `Actor` documents from Skryrun encounter deck entries
  - D&D 5e system: HP, AC, and CR mapped to system fields
  - Generic fallback: stats placed in biography HTML
  - Duplicate prevention via `skryrun.entityId` flag
- Side panel showing connection status and last 5 pushed items
- Notifications for successful pushes, auth failures, and errors
- English localisation strings
