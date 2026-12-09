import { requireOptionalNativeModule } from 'expo';
import { PermissionsAndroid, Platform } from 'react-native';

export type Printer = { name: string; address: string };
type Native = { paired(): Promise<Printer[]>; print(address: string, text: string): Promise<void> };
const native = requireOptionalNativeModule<Native>('BtPrinter');

async function ready(): Promise<Native> {
  if (!native) throw new Error('Bluetooth printing needs the installed APK');
  if (Platform.OS === 'android' && Number(Platform.Version) >= 31) {
    const r = await PermissionsAndroid.request('android.permission.BLUETOOTH_CONNECT');
    if (r !== 'granted') throw new Error('Allow the Nearby devices permission to use the printer');
  }
  return native;
}
export const paired = async () => (await ready()).paired();
export const print = async (address: string, text: string) => (await ready()).print(address, text);
