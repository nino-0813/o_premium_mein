import { pageMetadata } from '@/src/lib/page-metadata';

export const metadata = pageMetadata(
  '/about',
  'ブランドストーリー | 歯科用 穴あきタオル O PREMIUM',
  '現場の歯科衛生士の「もっと患者様に優しく、もっと治療しやすいタオルを」という想いから生まれた、歯科用穴あきタオルO PREMIUMの開発の背景をご紹介します。',
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
