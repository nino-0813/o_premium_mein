import { pageMetadata } from '@/src/lib/page-metadata';

export const metadata = pageMetadata(
  '/tokushoho',
  '特定商取引法に基づく表記 | O PREMIUM',
  '歯科用穴あきタオルO PREMIUM（運営：合同会社Proof）の特定商取引法に基づく表記です。',
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
