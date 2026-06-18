/* ===== RESET & BASE ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --pink: #ff6b7a;
  --pink-light: #ffd6d8;
  --pink-pale: #fff2f3;
  --purple: #c084fc;
  --purple-light: #f3e8ff;
  --text: #1a1a1a;
  --text-muted: #888;
  --text-light: #bbb;
  --bg: #fafafa;
  --white: #ffffff;
  --border: #f0f0f0;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --shadow-sm: 0 1px 4px rgba(255,107,122,0.08);
  --shadow-md: 0 4px 20px rgba(255,107,122,0.12);
}

html, body {
  height: 100%; overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', sans-serif;
  background: var(--bg);
  color: var(--text);
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
}

.hidden { display: none !important; }

input, select, textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-sm);
  font-size: 15px;
  font-family: inherit;
  background: var(--white);
  color: var(--text);
  outline: none;
  transition: border-color 0.2s;
  margin-bottom: 10px;
  display: block;
}
input:focus, select:focus, textarea:focus { border-color: var(--pink); }
input[readonly] { background: #f5f5f5; color: var(--text-muted); }
textarea { resize: none; }

/* ===== AUTH ===== */
.auth-screen {
  position: fixed; inset: 0;
  display: flex; align-items: flex-end; justify-content: center;
  background: linear-gradient(160deg, #ffb3bb 0%, #c084fc 50%, #ff6b7a 100%);
  z-index: 100;
}
.auth-bg {
  position: absolute; inset: 0; overflow: hidden;
}
.auth-hearts {
  position: absolute; inset: 0;
  display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
  gap: 40px; font-size: 40px; opacity: 0.15; pointer-events: none;
}
.auth-card {
  position: relative; z-index: 1;
  background: var(--white);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: 32px 28px 40px;
  width: 100%; max-width: 480px;
  box-shadow: var(--shadow-md);
}
.auth-logo {
  font-size: 26px; font-weight: 700; color: var(--pink);
  text-align: center; margin-bottom: 4px;
}
.auth-sub {
  text-align: center; color: var(--text-muted); font-size: 14px; margin-bottom: 28px;
}
.auth-form { display: flex; flex-direction: column; }
.form-label { font-size: 13px; color: var(--text-muted); margin-bottom: 10px; }
.auth-error {
  color: #e53e3e; font-size: 13px; text-align: center;
  background: #fff5f5; border-radius: var(--radius-sm); padding: 10px;
  margin-top: 8px;
}
.auth-success {
  color: #2d9748; font-size: 13px; text-align: center;
  background: #f0fff4; border-radius: var(--radius-sm); padding: 10px;
  margin-top: 8px;
}

/* ===== BUTTONS ===== */
.btn-primary {
  background: var(--pink); color: white;
  border: none; border-radius: var(--radius-sm);
  padding: 14px; font-size: 15px; font-weight: 600;
  cursor: pointer; width: 100%; margin-bottom: 10px;
  transition: opacity 0.15s, transform 0.1s;
}
.btn-primary:active { opacity: 0.85; transform: scale(0.98); }
.btn-ghost {
  background: transparent; color: var(--pink);
  border: 1.5px solid var(--pink-light); border-radius: var(--radius-sm);
  padding: 12px; font-size: 15px; font-weight: 500;
  cursor: pointer; width: 100%;
}
.btn-outline {
  background: transparent; color: var(--text-muted);
  border: 1.5px solid var(--border); border-radius: var(--radius-sm);
  padding: 10px 16px; font-size: 14px; cursor: pointer; width: 100%;
  margin-bottom: 10px;
}
.btn-small {
  background: var(--pink); color: white;
  border: none; border-radius: 8px;
  padding: 8px 14px; font-size: 13px; font-weight: 600;
  cursor: pointer; white-space: nowrap; flex-shrink: 0;
}
.btn-icon {
  background: var(--pink-pale); color: var(--pink);
  border: none; border-radius: 50%;
  width: 36px; height: 36px;
  font-size: 20px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

/* ===== SETUP ===== */
.setup-screen {
  position: fixed; inset: 0;
  background: var(--white);
  z-index: 90; overflow-y: auto; padding: 0 0 40px;
}
.setup-header {
  background: linear-gradient(135deg, var(--pink-light), var(--purple-light));
  padding: 60px 28px 28px; text-align: center;
}
.setup-header h2 { font-size: 22px; font-weight: 700; margin-bottom: 6px; }
.setup-header p { color: var(--text-muted); font-size: 14px; }
.setup-body { padding: 24px 28px; }
.setup-section { margin-bottom: 8px; }
.invite-code {
  font-size: 22px; font-weight: 700; letter-spacing: 4px;
  color: var(--pink); text-align: center;
  background: var(--pink-pale); border-radius: var(--radius-md);
  padding: 18px; margin-bottom: 12px;
}
.divider-or {
  text-align: center; position: relative; margin: 20px 0;
  color: var(--text-light); font-size: 13px;
}
.divider-or::before {
  content: ''; position: absolute; top: 50%; left: 0; right: 0; height: 1px;
  background: var(--border);
}
.divider-or span { background: var(--white); padding: 0 12px; position: relative; }

/* ===== MAIN APP ===== */
#app {
  position: fixed; inset: 0;
  display: flex; flex-direction: column;
  background: var(--bg);
}
.status-spacer { height: env(safe-area-inset-top, 20px); background: var(--pink); flex-shrink: 0; }

.screen {
  flex: 1; overflow-y: auto; overflow-x: hidden;
  padding-bottom: 90px;
  -webkit-overflow-scrolling: touch;
}
.screen.active { display: block; }
.screen.hidden { display: none; }

/* ===== PROFILE ===== */
.profile-hero {
  background: linear-gradient(160deg, #ffd6d8 0%, #f3e8ff 100%);
  padding: 28px 20px 24px;
  text-align: center;
}
.couple-avatars {
  display: flex; align-items: center; justify-content: center; gap: 4px;
  margin-bottom: 14px;
}
.avatar-wrap { position: relative; cursor: pointer; }
.avatar {
  width: 80px; height: 80px; border-radius: 50%;
  border: 3px solid white;
  display: flex; align-items: center; justify-content: center;
  font-size: 30px; font-weight: 700;
  overflow: hidden; position: relative;
}
.avatar img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
}
.avatar-me { background: #e8d5f5; color: #7c3aed; }
.avatar-partner { background: var(--pink-light); color: var(--pink); }
.avatar-edit-btn {
  position: absolute; bottom: 0; right: 0;
  background: white; border-radius: 50%;
  width: 24px; height: 24px;
  font-size: 12px; display: flex; align-items: center; justify-content: center;
  box-shadow: 0 1px 4px rgba(0,0,0,0.15);
}
.heart-center { font-size: 22px; margin: 0 2px; }
.couple-names {
  font-size: 18px; font-weight: 600; color: #c0392b; margin-bottom: 4px;
}
.couple-names .amp { margin: 0 8px; color: var(--pink); }
.together-since { font-size: 13px; color: #e57373; }
.timer-card {
  display: flex; align-items: center; justify-content: center;
  gap: 6px; flex-wrap: wrap;
  background: var(--white); margin: 16px 16px 0;
  border-radius: var(--radius-lg); padding: 16px 12px;
  box-shadow: var(--shadow-sm);
}
.timer-unit { text-align: center; min-width: 36px; }
.t-num { display: block; font-size: 22px; font-weight: 700; color: var(--pink); }
.t-lbl { font-size: 10px; color: var(--text-muted); }
.t-sep { font-size: 18px; color: var(--pink-light); font-weight: 300; }
.quote-card {
  margin: 12px 16px 0;
  background: var(--white); border-radius: var(--radius-md);
  border-left: 4px solid var(--pink);
  padding: 14px 16px;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
}
.quote-text { font-size: 14px; color: var(--text); line-height: 1.6; font-style: italic; }
.quote-from { font-size: 12px; color: var(--pink); margin-top: 6px; }
.profile-section { padding: 16px 16px 0; }
.section-label {
  font-size: 12px; color: var(--text-muted); text-transform: uppercase;
  letter-spacing: 0.05em; margin-bottom: 10px; font-weight: 500;
}
.since-row { display: flex; gap: 8px; align-items: flex-start; }
.since-row input { flex: 1; margin-bottom: 0; }
.locations-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.loc-card {
  background: var(--white); border-radius: var(--radius-md);
  padding: 12px; border: 1.5px solid var(--border);
}
.loc-card input { margin-bottom: 8px; font-size: 13px; padding: 8px 10px; }
.loc-name { font-size: 13px; font-weight: 600; color: var(--text); margin-bottom: 8px; }

/* ===== SCREEN HEADER ===== */
.screen-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 20px 12px;
  position: sticky; top: 0; background: var(--bg); z-index: 10;
}
.screen-header h2 { font-size: 20px; font-weight: 700; }

/* ===== PLACES ===== */
.places-list { padding: 0 16px; }
.place-card {
  background: var(--white); border-radius: var(--radius-md);
  border: 1.5px solid var(--border); margin-bottom: 12px; overflow: hidden;
  box-shadow: var(--shadow-sm);
}
.place-card-header { padding: 14px; }
.place-card-title { font-size: 15px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
.place-card-addr { font-size: 13px; color: var(--text-muted); margin-bottom: 6px; }
.place-card-notes { font-size: 13px; color: var(--text); line-height: 1.5; margin-bottom: 8px; }
.place-tags { display: flex; gap: 6px; flex-wrap: wrap; }
.place-tag {
  font-size: 11px; padding: 3px 10px; border-radius: 20px;
  background: var(--pink-pale); color: var(--pink); font-weight: 500;
}
.place-actions { display: flex; gap: 8px; padding: 0 14px 12px; }
.place-actions button {
  flex: 1; padding: 8px; border-radius: 8px; border: none; cursor: pointer;
  font-size: 13px; font-weight: 500;
}
.btn-maps { background: #e8f5e9; color: #2e7d32; }
.btn-delete { background: #fff5f5; color: #e53e3e; }

/* ===== CALENDAR ===== */
.cal-nav-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 4px 20px 12px;
}
.cal-nav-row span { font-size: 15px; font-weight: 600; color: var(--text); }
.cal-grid-wrap { padding: 0 16px; margin-bottom: 16px; }
.cal-days-header {
  display: grid; grid-template-columns: repeat(7, 1fr);
  margin-bottom: 4px;
}
.cal-days-header span {
  text-align: center; font-size: 11px; color: var(--text-muted);
  font-weight: 500; padding: 4px 0;
}
.cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
.cal-day {
  aspect-ratio: 1; display: flex; align-items: center; justify-content: center;
  font-size: 13px; border-radius: 50%; cursor: pointer; color: var(--text);
  position: relative;
}
.cal-day:hover { background: var(--pink-pale); }
.cal-day.today { background: var(--pink); color: white; font-weight: 700; }
.cal-day.has-event::after {
  content: ''; position: absolute; bottom: 3px; left: 50%; transform: translateX(-50%);
  width: 4px; height: 4px; border-radius: 50%; background: var(--pink);
}
.cal-day.today.has-event::after { background: rgba(255,255,255,0.7); }
.events-list { padding: 0 16px; }
.event-card {
  background: var(--white); border-radius: var(--radius-md);
  border: 1.5px solid var(--border); margin-bottom: 12px; padding: 14px;
  box-shadow: var(--shadow-sm);
}
.event-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
.event-title { font-size: 13px; color: var(--text-muted); margin-bottom: 2px; }
.event-date-badge {
  font-size: 11px; background: var(--pink-pale); color: var(--pink);
  border-radius: 20px; padding: 3px 10px; white-space: nowrap;
}
.event-goal-box {
  background: var(--pink-pale); border-radius: 10px; padding: 10px 12px;
  margin-bottom: 10px; border: 1.5px solid var(--pink-light);
}
.event-goal-label { font-size: 10px; color: var(--pink); font-weight: 600; margin-bottom: 3px; letter-spacing: 0.04em; }
.event-goal-val { font-size: 14px; font-weight: 600; color: var(--text); }
.event-row { display: flex; gap: 10px; align-items: flex-start; margin-bottom: 8px; }
.event-row-icon { font-size: 16px; flex-shrink: 0; }
.event-row-content { flex: 1; }
.event-row-label { font-size: 11px; color: var(--text-muted); }
.event-row-val { font-size: 13px; color: var(--text); }
.event-comment { background: #f8f9fa; border-radius: 8px; padding: 8px 10px; font-size: 12px; color: var(--text-muted); margin-top: 6px; }
.event-actions { display: flex; gap: 8px; margin-top: 10px; }
.event-actions button {
  flex: 1; padding: 8px; border-radius: 8px; border: none; cursor: pointer; font-size: 13px; font-weight: 500;
}
.btn-route { background: #e8f5e9; color: #2e7d32; }
.btn-del-event { background: #fff5f5; color: #e53e3e; }

/* ===== MODAL ===== */
.modal {
  position: fixed; inset: 0; z-index: 200;
  background: rgba(0,0,0,0.45);
  display: flex; align-items: flex-end; justify-content: center;
}
.modal-card {
  background: var(--white);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: 24px 20px 40px; width: 100%; max-width: 480px;
  max-height: 90vh; overflow-y: auto;
}
.modal-tall { max-height: 95vh; }
.modal-header {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 20px;
}
.modal-header h3 { font-size: 18px; font-weight: 700; }
.field-highlight {
  background: var(--pink-pale); border-radius: var(--radius-md);
  padding: 12px 14px; margin-bottom: 10px; border: 1.5px solid var(--pink-light);
}
.field-highlight input { border: none; background: transparent; margin-bottom: 0; padding: 6px 0; font-weight: 600; }
.field-highlight input:focus { border: none; }
.highlight-label { font-size: 12px; color: var(--pink); font-weight: 600; margin-bottom: 4px; display: block; }

/* ===== ROUTE ===== */
.route-picker { padding: 0 16px 16px; }
.route-picker select { margin-bottom: 12px; }
.map-embed {
  margin: 0 16px 12px; height: 200px;
  border-radius: var(--radius-md); overflow: hidden;
  border: 1.5px solid var(--border);
}
.map-embed iframe { width: 100%; height: 100%; border: none; }
.route-totals {
  display: flex; justify-content: space-around;
  background: var(--pink-pale); border-radius: var(--radius-md);
  margin: 0 16px 12px; padding: 14px;
  border: 1.5px solid var(--pink-light);
}
.rt-item { text-align: center; }
.rt-num { font-size: 18px; font-weight: 700; color: var(--pink); display: block; }
.rt-lbl { font-size: 11px; color: var(--text-muted); }
.route-steps { padding: 0 16px; }
.route-step {
  display: flex; gap: 12px; align-items: flex-start;
  padding: 12px 0; border-bottom: 1px solid var(--border);
}
.route-step:last-child { border-bottom: none; }
.step-icon {
  width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center; font-size: 16px;
}
.step-icon.home { background: var(--purple-light); }
.step-icon.dest { background: var(--pink-light); }
.step-icon.food { background: #fff3cd; }
.step-info { flex: 1; }
.step-title { font-size: 13px; font-weight: 600; color: var(--text); margin-bottom: 2px; }
.step-sub { font-size: 12px; color: var(--text-muted); }
.step-meta { text-align: right; flex-shrink: 0; }
.step-dist { font-size: 14px; font-weight: 700; color: var(--pink); }
.step-time { font-size: 11px; color: var(--text-muted); }

/* ===== BOTTOM NAV ===== */
.bottom-nav {
  display: flex; align-items: center; justify-content: space-around;
  height: 70px; background: var(--white);
  border-top: 1px solid var(--border);
  padding-bottom: env(safe-area-inset-bottom, 0);
  flex-shrink: 0;
}
.nav-item {
  display: flex; flex-direction: column; align-items: center; gap: 2px;
  cursor: pointer; padding: 8px 14px; border-radius: var(--radius-sm);
  background: transparent; border: none; flex: 1;
  transition: background 0.15s;
}
.nav-item:hover { background: var(--pink-pale); }
.nav-icon { font-size: 22px; }
.nav-label { font-size: 10px; color: var(--text-muted); font-weight: 500; }
.nav-item.active .nav-label { color: var(--pink); }

/* ===== EMPTY STATE ===== */
.empty-state {
  text-align: center; color: var(--text-muted); font-size: 14px;
  padding: 40px 20px; line-height: 1.8;
}
.empty-state span { font-size: 12px; color: var(--text-light); display: block; }

/* ===== TOAST ===== */
.toast {
  position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
  background: #1a1a1a; color: white;
  padding: 10px 20px; border-radius: 30px;
  font-size: 14px; z-index: 300;
  transition: opacity 0.3s;
}
