// ====== PER-APP LICENSE SETTINGS ======
// PROJECT_CODE: same code as in the License Generator "Projects" list (register it there first).
// PUBLIC_KEY_HEX: Ed25519 PUBLIC key (64 hex chars) of the "billmate" project. Paste yours here, or run `npm run license:project`.
// Never put a private key here. Until a real key is set no license can be activated (the 7-day trial still works).
export const PROJECT_CODE = "billmate";
export const PUBLIC_KEY_HEX = "e655dca6b20e92e5b5f1b854651eaa1f60a14a35eb3fc010b7a4530fca7afdd5";
// =======================================
// DEVICE_PREFIX: app name at the start of the Device ID ("BillMate-87A9-F285-E2DF"); unique per app.
export const DEVICE_PREFIX = "BillMate";
// New app: no legacy licenses exist.
export const ACCEPT_LEGACY_DEVICE_ID = false;
// RetailX License Hub: activation record, heartbeat and kill switch. The offline check stays the base; the Hub can only ADD a block.
// If the Hub cannot be reached the app keeps working on its offline license. Set "" to disable.
export const HUB_URL = "https://retail-x-license-hub-phi.vercel.app";
export const KEY_CONFIGURED = /^[0-9a-fA-F]{64}$/.test(PUBLIC_KEY_HEX);
