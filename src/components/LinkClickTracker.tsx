'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/src/lib/gtag';

// お試しセット・購入・問い合わせへのリンクと、メール・電話のリンクのクリックを記録する。
// ボタンごとにonClickを書かず、ページ全体のクリックをまとめて拾う。
const PATH_EVENTS: Record<string, string> = {
  '/purchase': 'click_purchase',
  '/contact': 'click_contact',
};

export default function LinkClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const anchor = (e.target as Element | null)?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      const params = {
        link_text: (anchor.textContent || '').trim().slice(0, 100),
        link_location: anchor.closest('header') ? 'header' : anchor.closest('footer') ? 'footer' : 'body',
      };

      if (href.startsWith('mailto:')) return trackEvent('click_email', params);
      if (href.startsWith('tel:')) return trackEvent('click_phone', params);

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      const name =
        url.pathname === '/purchase' && url.searchParams.get('plan') === 'trial'
          ? 'click_trial_set'
          : PATH_EVENTS[url.pathname];
      if (name) trackEvent(name, params);
    }
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
