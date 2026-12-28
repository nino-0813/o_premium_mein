import { pageMetadata } from '@/src/lib/page-metadata';

export const metadata = pageMetadata(
  '/privacy',
  'プライバシーポリシー | O PREMIUM',
  '歯科用穴あきタオルO PREMIUM（運営：合同会社Proof）のプライバシーポリシーです。',
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
