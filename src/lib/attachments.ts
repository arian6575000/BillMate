// Optional pictures (payment proof, product photo): camera or gallery. The picture is copied into app storage so it survives cache clean-up.
import * as ImagePicker from 'expo-image-picker';
import { Directory, File, Paths } from 'expo-file-system';

export async function pickImage(source: 'camera' | 'gallery', folder = 'proofs', opts: { square?: boolean; quality?: number } = {}): Promise<string | null> {
  if (source === 'camera') {
    const p = await ImagePicker.requestCameraPermissionsAsync();
    if (!p.granted) throw new Error('Camera permission is needed to take a photo');
  }
  const options: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: opts.quality ?? 0.5, ...(opts.square ? { allowsEditing: true, aspect: [1, 1] as [number, number] } : {}) };
  const r = source === 'camera' ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options);
  if (r.canceled || !r.assets[0]) return null;
  const dir = new Directory(Paths.document, folder);
  dir.create({ idempotent: true, intermediates: true });
  const ext = r.assets[0].uri.split('.').pop()?.toLowerCase() || 'jpg';
  const dest = new File(dir, `${folder}-${Date.now()}.${ext.length <= 4 ? ext : 'jpg'}`);
  await new File(r.assets[0].uri).copy(dest);
  return dest.uri;
}
export const pickProof = (source: 'camera' | 'gallery') => pickImage(source, 'proofs');
export function removeProof(uri: string) {
  if (!uri) return;
  try { const f = new File(uri); if (f.exists) f.delete(); } catch { /* already gone */ }
}
export function removeAllProofs() {
  for (const n of ['proofs', 'products']) { try { const d = new Directory(Paths.document, n); if (d.exists) d.delete(); } catch { /* ignore */ } }
}
