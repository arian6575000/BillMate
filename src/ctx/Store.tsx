// Database, shop profile and the current cart.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as SQLite from 'expo-sqlite';
import { fromExpo } from '../db/expoAdapter';
import { migrate, type Db } from '../db/schema';
import { getShop, saveShop, type Product, type Shop } from '../db/repo';
import { removeAllProofs } from '../lib/attachments';
import { Loading } from '../design';
import { configure } from '../lib/tr';

const NAME = 'billmate.db';
export type Line = { id: string; name: string; price: number; cost: number; qty: number };
interface Store {
  db: Db; shop: Shop; setShop: (s: Shop) => Promise<void>;
  cart: Line[]; add: (p: Product) => void; setQty: (id: string, qty: number) => void; clearCart: () => void;
  erase: () => Promise<void>;
}
const Ctx = createContext<Store>(null as any);
export const useStore = () => useContext(Ctx);

let raw: SQLite.SQLiteDatabase | null = null;
async function open(): Promise<{ db: Db; shop: Shop }> {
  raw = await SQLite.openDatabaseAsync(NAME);
  await raw.execAsync('PRAGMA journal_mode = WAL;');
  const db = fromExpo(raw);
  await migrate(db);
  const shop = await getShop(db);
  configure({ business: shop.business });
  return { db, shop };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ db: Db; shop: Shop } | null>(null);
  const [cart, setCart] = useState<Line[]>([]);
  useEffect(() => { open().then(setState).catch((e) => console.error('database', e)); }, []);

  const add = useCallback((p: Product) => setCart((c) => c.some((l) => l.id === p.id)
    ? c.map((l) => (l.id === p.id ? { ...l, qty: l.qty + 1 } : l))
    : [...c, { id: p.id, name: p.name, price: p.price, cost: p.cost, qty: 1 }]), []);
  const setQty = useCallback((id: string, qty: number) => setCart((c) => (qty <= 0 ? c.filter((l) => l.id !== id) : c.map((l) => (l.id === id ? { ...l, qty } : l)))), []);
  const clearCart = useCallback(() => setCart([]), []);
  const setShop = useCallback(async (shop: Shop) => {
    if (!state) return;
    await saveShop(state.db, shop);
    configure({ business: shop.business });
    setState({ db: state.db, shop });
  }, [state]);
  const erase = useCallback(async () => {
    setState(null); setCart([]);
    try { await raw?.closeAsync(); await SQLite.deleteDatabaseAsync(NAME); } catch (e) { console.warn('erase', e); }
    removeAllProofs();
    setState(await open());
  }, []);

  const value = useMemo(() => (state ? { ...state, setShop, cart, add, setQty, clearCart, erase } : null), [state, setShop, cart, add, setQty, clearCart, erase]);
  return value ? <Ctx.Provider value={value}>{children}</Ctx.Provider> : <Loading />;
}
