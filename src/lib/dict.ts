// Strings shared by the toast/confirm helpers, lock screen and license gate. The app is English-only.
export const D: Record<string, string> = {
  cancel: 'Cancel', confirm: 'Confirm', areYouSure: 'Are you sure?', copied: 'Copied',
  enterPin: 'Enter PIN', wrongPin: 'Wrong PIN', pin4: 'PIN must be 4 digits', pinWait: 'Too many attempts. Try again in {n}s',
  forgotPin: 'Forgot PIN?', forgotPinMsg: 'The only way to reset is to erase all data on this device.',
  eraseEverything: 'Erase everything', useBiometric: 'Use fingerprint / face',
  licTitle: 'Activation', licDeviceId: 'Your Device ID', licHint: 'Send this Device ID to the software provider to get your license key.',
  licPaste: 'License key', licPasteBtn: 'Paste', licCopy: 'Copy', licShare: 'Share', licActivate: 'Activate', licActivated: 'License activated',
  licExpiring: 'License expires in {n} day(s). Contact your provider to renew.',
  licFormat: 'License format is wrong', licSignature: 'Invalid license (signature)', licProject: 'This license is not for BillMate',
  licMachine: 'This license is for a different device', licExpired: 'License has expired', licClock: 'Device date/time is wrong, please correct it',
  licConfig: 'App build is missing its license key. Contact the developer.', licBlocked: 'This license has been blocked. Contact your provider.',
  trialBanner: 'Free demo: {n} day(s) left', trialExpired: 'Your free demo has ended. Enter a license key to continue.',
  trialHint: 'Try every feature free for 7 days. The demo can be used only once on this device.', trialStart: 'Start 7-day free demo',
};
