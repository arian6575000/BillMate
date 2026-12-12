# BillMate (Android)

Simple offline billing app for any shop or service business (car wash, salon, workshop, cafe, retail...). Expo (SDK 58) + React Native + TypeScript.

Developed by RetailX Solution · 03286575000

## Features
Dashboard (sales, cash/online, expenses, profit, top items) · Products and categories · Cart and checkout (cash / online with optional photo attachment) ·
History · Bluetooth thermal print (58/80 mm), PDF, WhatsApp · PIN / fingerprint lock · 7-day one-time demo, offline license and RetailX License Hub.

## Before selling
1. Put this project's public key in `src/license/config.ts` (`PUBLIC_KEY_HEX`), or run `npm run license:project`.
2. Register project code `billmate` in the License Generator / Hub.
3. Use your own release keystore (see `plugins/withReleaseSigning.js`).

## Commands
`npm install --legacy-peer-deps` · `npm test` · `npm run typecheck` · `npx expo start`

## Known limits
- Android removes the demo record on uninstall or "clear data", so the demo is once per installation.
- Thermal printing sends ASCII text only (no Urdu).
- Data lives only on this device; there is no backup/restore yet.
