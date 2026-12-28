// GA4へのイベント送信。gtagの読み込み前やサーバー側では何もしない。
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const TOWEL_UNIT_PRICE = 1100;
export const PIECES_PER_SET = 10;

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
