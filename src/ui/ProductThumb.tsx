// Product picture: the custom photo when there is one, otherwise a tinted tile with the product icon.
import React from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { toneColors, toneOf, type IconName } from '../design';
import type { Product } from '../db/repo';

export function ProductThumb({ p, height = 100, round = 0, width }: { p: Pick<Product, 'id' | 'category_id' | 'icon' | 'image'>; height?: number; round?: number; width?: number | '100%' }) {
  const [bg, fg] = toneColors(toneOf(p.category_id ?? p.id));
  return (
    <View style={{ width: width ?? '100%', height, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: round }}>
      {p.image ? <Image source={{ uri: p.image }} style={{ width: '100%', height: '100%' }} contentFit="cover" transition={150} />
        : <Ionicons name={p.icon as IconName} size={Math.min(44, height * 0.42)} color={fg} />}
    </View>
  );
}
