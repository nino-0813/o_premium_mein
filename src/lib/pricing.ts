// 価格と送料の決まり。購入ページの表示とStripeの決済で同じ計算を使う。
export const TOWEL_UNIT_PRICE = 1100; // 1枚・税込
export const PIECES_PER_SET = 10;
export const SHIPPING_FEE = 800; // 全国一律・税込
export const FREE_SHIPPING_THRESHOLD = 30000; // この金額（税込・商品代）以上で送料無料

export function calcOrder(sets: number) {
  const subtotal = TOWEL_UNIT_PRICE * PIECES_PER_SET * sets;
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}

// お試しセット：3枚・税込2,000円・送料込み（1回の注文で1セット）
export const TRIAL_PRICE = 2000;
export const TRIAL_PIECES = 3;
export const TRIAL_PATH = '/purchase?plan=trial';
