import { pageMetadata } from '@/src/lib/page-metadata';

export const metadata = pageMetadata(
  '/contact',
  'お問い合わせ | 歯科用 穴あきタオル O PREMIUM',
  '歯科用穴あきタオル（ドレープタオル）O PREMIUMへのお問い合わせはこちら。ご注文や導入に関するご相談を受け付けています。',
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
