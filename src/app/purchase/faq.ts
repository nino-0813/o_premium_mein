import { FREE_SHIPPING_THRESHOLD, PIECES_PER_SET, SHIPPING_FEE, TOWEL_UNIT_PRICE, TRIAL_PIECES, TRIAL_PRICE } from '@/src/lib/pricing';

// 購入ページの「よくある質問」。画面表示とGoogle向けの構造化データの両方で使う。
// 内容は特定商取引法に基づく表記・製品情報と一致させること。
export type PurchaseFaq = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`;

export const PURCHASE_FAQ: PurchaseFaq[] = [
  {
    q: '送料はいくらですか？',
    a: `全国一律${yen(SHIPPING_FEE)}（税込）です。商品代金の合計が${yen(FREE_SHIPPING_THRESHOLD)}（税込）以上のご注文は送料無料です（${PIECES_PER_SET * 3}枚以上のご注文が対象です）。お試しセットは送料込みの価格です。`,
  },
  {
    q: '何枚から注文できますか？',
    a: `通常購入は${PIECES_PER_SET}枚単位で、1枚${yen(TOWEL_UNIT_PRICE)}（税込）、${PIECES_PER_SET}枚で${yen(TOWEL_UNIT_PRICE * PIECES_PER_SET)}（税込）です。初めての方には${TRIAL_PIECES}枚のお試しセット（${yen(TRIAL_PRICE)}・税込・送料込み）もご用意しています。`,
  },
  {
    q: '支払い方法は何がありますか？',
    a: '現在はクレジットカード決済のみ承っております。決済はStripeの安全な決済画面で行われ、カード情報は当社に保存されません。',
  },
  {
    q: 'いつ届きますか？',
    a: 'ご注文確定後、3営業日以内に発送いたします。お届け先は日本国内に限ります。',
  },
  {
    q: '購入前に実物を確かめられますか？',
    a: `${TRIAL_PIECES}枚のお試しセットを${yen(TRIAL_PRICE)}（税込・送料込み）でご用意しています。このページ上部の「ご購入方法」で「お試しセット」をお選びください。1回のご注文につき1セットです。`,
  },
  {
    q: 'サイズと素材を教えてください。',
    a: 'サイズは約35cm×34cm、素材は綿100%（超甘撚り糸使用）です。色はグレーの穴あき仕様で、ほつれ防止のパイピング縫製を施しています。',
    link: { href: '/product', label: '製品情報を見る' },
  },
  {
    q: '返品・交換はできますか？',
    a: '商品到着後7日以内に限り、不良品・誤送品の場合のみ返品・交換いたします。お客様のご都合によるキャンセル・返品はお受けできませんので、ご了承ください。',
  },
  {
    q: '領収書は発行できますか？',
    a: '領収書が必要な場合は、ご注文時のお名前と決済日を添えて、お問い合わせフォームからご連絡ください。',
    link: { href: '/contact', label: 'お問い合わせフォーム' },
  },
];
