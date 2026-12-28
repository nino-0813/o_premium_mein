import { pageMetadata } from '@/src/lib/page-metadata';

export const metadata = pageMetadata(
  '/sample',
  '無料サンプル請求 | 歯科用 穴あきタオル O PREMIUM',
  '歯科医院様限定で、歯科用穴あきタオル（ドレープタオル）O PREMIUMの無料サンプルをお送りしています。肌触りや吸水性を実際にお確かめください。',
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
