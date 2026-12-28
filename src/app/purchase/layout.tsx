import { pageMetadata } from '@/src/lib/page-metadata';

export const metadata = pageMetadata(
  '/purchase',
  'ご購入 | 歯科用 穴あきタオル O PREMIUM',
  '歯科用穴あきタオル（ドレープタオル）O PREMIUMのご購入ページ。1枚1,100円（税込）、10枚単位でご注文いただけます。クレジットカード決済に対応しています。',
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
