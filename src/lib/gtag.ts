import { PIECES_PER_SET, TOWEL_UNIT_PRICE, TRIAL_PIECES, TRIAL_PRICE } from '@/src/lib/pricing';

// GA4へのイベント送信。gtagの読み込み前やサーバー側では何もしない。
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}


export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

// 商品情報（GA4のeコマース形式）
export function towelItem(sets: number) {
  return {
    item_id: 'opremium-towel-01',
    item_name: 'O PREMIUM（オー・プレミアム）',
    price: TOWEL_UNIT_PRICE,
    quantity: sets * PIECES_PER_SET,
  };
}

// お試しセット（3枚・送料込み）
export function trialItem() {
  return {
    item_id: 'opremium-trial-3',
    item_name: `O PREMIUM お試しセット（${TRIAL_PIECES}枚）`,
    price: TRIAL_PRICE,
    quantity: 1,
  };
}
