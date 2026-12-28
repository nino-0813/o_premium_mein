import { pageMetadata } from '@/src/lib/page-metadata';

export const metadata = pageMetadata(
  '/reviews',
  '導入事例・口コミ | 歯科用 穴あきタオル O PREMIUM',
  '歯科用穴あきタオル（ドレープタオル）O PREMIUMを導入した歯科医院の先生・歯科衛生士の声をご紹介します。',
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
