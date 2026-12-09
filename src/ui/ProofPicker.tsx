// Optional payment attachment: take a photo or choose one from the gallery; preview, replace or remove.
import React, { useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { Button, Row, Soft, Txt, color, radius } from '../design';
import { useApp } from '../ctx/AppContext';
import { pickProof } from '../lib/attachments';

export function ProofPicker({ uri, onChange }: { uri: string; onChange: (uri: string) => void }) {
  const { toast } = useApp();
  const [full, setFull] = useState(false);
  const pick = async (source: 'camera' | 'gallery') => {
    try { const u = await pickProof(source); if (u) onChange(u); }
    catch (e: any) { toast(e?.message ?? 'Could not attach the photo', 'error'); }
  };
  return (
    <View style={{ gap: 8 }}>
      <Txt v="smallM" color={color.soft}>Payment attachment (optional)</Txt>
      {uri ? (
        <Pressable onPress={() => setFull(true)}><Image source={{ uri }} style={{ width: '100%', height: 150, borderRadius: radius.md, backgroundColor: color.line }} contentFit="cover" /></Pressable>
      ) : <Soft>Screenshot or photo of the online payment.</Soft>}
      <Row>
        <Button style={{ flex: 1 }} size="sm" variant="tonal" icon="camera" label="Camera" onPress={() => pick('camera')} />
        <Button style={{ flex: 1 }} size="sm" variant="tonal" icon="images" label="Gallery" onPress={() => pick('gallery')} />
        {uri ? <Button size="sm" variant="danger" icon="trash" onPress={() => onChange('')} /> : null}
      </Row>
      <Modal visible={full} transparent animationType="fade" onRequestClose={() => setFull(false)}>
        <Pressable onPress={() => setFull(false)} style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.92)', padding: 16 }}>
          <Image source={{ uri }} style={{ flex: 1 }} contentFit="contain" />
          <Txt color="#fff" center>Tap to close</Txt>
        </Pressable>
      </Modal>
    </View>
  );
}
