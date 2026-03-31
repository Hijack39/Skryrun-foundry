// A collapsible side panel in Foundry showing sync status
// and recent pushes. Minimal UI — the primary interaction
// is via the push queue from Skryrun.

export class SkryrunPanel extends Application {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      id: 'skryrun-panel',
      title: 'Skryrun',
      template: 'modules/skryrun/templates/skryrun-panel.html',
      width: 300,
      height: 'auto',
      minimizable: true,
      resizable: false,
    })
  }

  getData() {
    return {
      connected: true,
      worldName: game.settings.get('skryrun', 'worldName') || 'Connected',
      recentPushes: this.recentPushes || [],
    }
  }

  addRecentPush(title, type) {
    if (!this.recentPushes) this.recentPushes = []
    this.recentPushes.unshift({
      title,
      type,
      time: new Date().toLocaleTimeString(),
    })
    if (this.recentPushes.length > 5) this.recentPushes.pop()
    this.render()
  }
}
