// A business profile ("service file"): everything BillMate needs to behave like the shop it is installed in.
// Pure data, no React/Expo imports, so it is unit-tested under Node.
export type Bi = { en: string; ur: string };
/** [English name, Urdu name, sample price in Rs]. Sample prices are only a starting point: the owner edits them. */
export type Item = [en: string, ur: string, rs: number];
export type Cat = { en: string; ur: string; icon: string; items: Item[] };
export type Profile = {
  id: string;
  icon: string;            // Ionicons name
  name: Bi;
  about: Bi;               // one line shown on the setup card
  item: Bi;                // what one thing sold is called (Service, Medicine, Dish...)
  items: Bi;               // plural
  types: [key: string, en: string, ur: string][];   // checkout order types; the first is the default
  ref?: Bi;                // optional per-bill reference (Vehicle no., IMEI, Table no...)
  cats: Cat[];             // sample categories and items offered at setup
};
