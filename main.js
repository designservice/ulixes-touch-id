'use strict';
const { Plugin, Platform } = require('obsidian');

module.exports = class UlixesTouchID extends Plugin {
  onload() {
    if (!Platform.isMacOS || !Platform.isDesktopApp || Platform.isMobile) return;
    let remote;
    try { remote = require('@electron/remote'); } catch { return; }
    this.apiVersion = 1;
    this.epoch = 0;
    this.active = true;
    this.host = remote;
    const announce = () => this.app.workspace.trigger('ulixes:touch-id-status');
    const invalidate = () => {
      this.epoch++;
      this.app.workspace.trigger('ulixes:mac-away');
    };
    this.register(() => {
      this.active = false;
      this.epoch++;
      this.host = null;
      announce();
    });
    try {
      const power = remote.powerMonitor;
      for (const event of ['lock-screen', 'suspend']) {
        power.on(event, invalidate);
        this.register(() => power.off(event, invalidate));
      }
    } catch { /* The main plugin also has its own idle timer. */ }
    // The plugin registry may not contain this instance until onload returns.
    const timer = window.setTimeout(() => { if (this.active) announce(); }, 0);
    this.register(() => window.clearTimeout(timer));
  }

  available() {
    try {
      const prefs = this.host?.systemPreferences;
      return this.active === true && typeof prefs?.promptTouchID === 'function'
        && prefs.canPromptTouchID() === true;
    } catch { return false; }
  }

  // Electron's macOS prompt uses userPresence. canPromptTouchID only
  // checks biometrics and may be false during lockout or after removal.
  supportsMacLogin() {
    try { return this.active === true && typeof this.host?.systemPreferences?.promptTouchID === 'function'; }
    catch { return false; }
  }

  async authenticate(enrolling, chinese, useMacLogin = false) {
    if (this.busy || !(useMacLogin ? this.supportsMacLogin() : this.available())) return false;
    const epoch = this.epoch;
    this.busy = true;
    try {
      const reason = enrolling
        ? (chinese ? '为 Ulixes 启用触控 ID' : 'Enable Touch ID for Ulixes')
        : (chinese ? '解锁 Ulixes' : 'Unlock Ulixes');
      const request = this.host.systemPreferences.promptTouchID(reason);
      if (typeof request?.then !== 'function' || (await request) !== undefined) return false;
      return this.active === true && this.epoch === epoch;
    } catch {
      return false;
    } finally {
      this.busy = false;
    }
  }
};
