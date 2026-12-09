import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Linking, Share } from 'react-native';
import type { Bill, BillItem, Shop } from '../db/repo';
import { receiptHtml, receiptText } from './receipt';
import * as BtPrinter from '../../modules/bt-printer/src';

export async function sharePdf(shop: Shop, bill: Bill, items: BillItem[]) {
  const { uri } = await Print.printToFileAsync({ html: receiptHtml(shop, bill, items) });
  await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: `Bill #${bill.number}` });
}
/** Android print dialog (Wi-Fi / USB printers and print-service apps). */
export const systemPrint = (shop: Shop, bill: Bill, items: BillItem[]) => Print.printAsync({ html: receiptHtml(shop, bill, items) });

export async function whatsappBill(shop: Shop, bill: Bill, items: BillItem[]) {
  const text = '```' + receiptText(shop, bill, items) + '```';
  let phone = bill.customer_phone.replace(/\D/g, '');
  if (phone.startsWith('0')) phone = '92' + phone.slice(1);
  try { await Linking.openURL(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`); } catch { await Share.share({ message: text }); }
}
export async function thermalPrint(shop: Shop, bill: Bill, items: BillItem[]) {
  if (!shop.printerAddress) throw new Error('Choose a thermal printer in Settings first');
  await BtPrinter.print(shop.printerAddress, receiptText(shop, bill, items) + '\n\n\n\n');
}
