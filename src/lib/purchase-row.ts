import type Stripe from 'stripe';

// 「購入履歴」シートの列。Webhookと過去分の取り込みで同じ並びを使う。
export const PURCHASE_HEADER = [
  '購入日時',
  '決済ID',
  '支払い状況',
  '金額（税込）',
  '通貨',
  'セット数',
  '枚数',
  'メール',
  '名前',
  '電話番号',
  '請求先住所',
  '配送先氏名',
  '配送先住所',
] as const;

export const PURCHASE_LAST_COLUMN = 'M';

export function toJstTimestamp(date: Date) {
  // Vercel/Node runs in UTC; log as JST for sheets readability
  const jst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${jst.getUTCFullYear()}/${pad(jst.getUTCMonth() + 1)}/${pad(jst.getUTCDate())} ${pad(jst.getUTCHours())}:${pad(jst.getUTCMinutes())}:${pad(jst.getUTCSeconds())}`;
}

export function formatAddress(address: Stripe.Address | null | undefined) {
  if (!address) return '';
  const postal = address.postal_code ? `〒${address.postal_code} ` : '';
  const body = [address.state, address.city, address.line1, address.line2]
    .filter(Boolean)
    .join('');
  const country = address.country && address.country !== 'JP' ? ` (${address.country})` : '';
  return `${postal}${body}${country}`.trim();
}

// Stripeは +819012345678 の形で返すので、国内番号は 09012345678 の形にそろえる
export function formatPhone(phone: string) {
  return phone.startsWith('+81') ? `0${phone.slice(3)}` : phone;
}

export function buildPurchaseRow(session: Stripe.Checkout.Session): string[] {
  const details = session.customer_details;
  const shipping =
    session.collected_information?.shipping_details ??
    (session as { shipping_details?: Stripe.Checkout.Session.CollectedInformation.ShippingDetails | null })
      .shipping_details ??
    null;

  return [
    toJstTimestamp(new Date(session.created * 1000)),
    session.id,
    session.payment_status ?? '',
    session.amount_total != null ? String(session.amount_total) : '',
    session.currency ?? '',
    String(session.metadata?.sets ?? ''),
    String(session.metadata?.pieces ?? ''),
    details?.email ?? session.customer_email ?? '',
    details?.name ?? '',
    // 先頭の0や+が数式・数値として扱われないよう文字列にする
    details?.phone ? `'${formatPhone(details.phone)}` : '',
    formatAddress(details?.address),
    shipping?.name ?? '',
    formatAddress(shipping?.address),
  ];
}
