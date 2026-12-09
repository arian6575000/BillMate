// Optional payment proof: camera or gallery. The picture is copied into app storage so it survives cache clean-up.
import * as ImagePicker from 'expo-image-picker';
import { Directory, File, Paths } from 'expo-file-system';

export async function pickProof(source: 'camera' | 'gallery'): Promise<string | null> {
  if (source === 'camera') {
    const p = await ImagePicker.requestCameraPermissionsAsync();
    if (!p.granted) throw new Error('Camera permission is needed to take a photo');
  }
  const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 0.5 };
  const r = source === 'camera' ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options);
  if (r.canceled || !r.assets[0]) return null;
  const dir = new Directory(Paths.document, 'proofs');
  dir.create({ idempotent: true, intermediates: true });
  const ext = r.assets[0].uri.split('.').pop()?.toLowerCase() || 'jpg';
  const dest = new File(dir, `proof-${Date.now()}.${ext.length <= 4 ? ext : 'jpg'}`);
  await new File(r.assets[0].uri).copy(dest);
  return dest.uri;
}
export function removeProof(uri: string) {
  if (!uri) return;
  try { const f = new File(uri); if (f.exists) f.delete(); } catch { /* already gone */ }
}
export function removeAllProofs() {
  try { const d = new Directory(Paths.document, 'proofs'); if (d.exists) d.delete(); } catch { /* ignore */ }
}
