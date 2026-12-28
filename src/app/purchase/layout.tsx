import { pageMetadata } from '@/src/lib/page-metadata';
import { PURCHASE_FAQ } from './faq';

export const metadata = pageMetadata(
  '/purchase',
  'ご購入 | 歯科用 穴あきタオル O PREMIUM',
  '歯科用穴あきタオル（ドレープタオル）O PREMIUMのご購入ページ。1枚1,100円（税込）、10枚単位でご注文いただけます。初めての方には3枚のお試しセット（2,000円・送料込み）もご用意しています。',
);

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: PURCHASE_FAQ.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {children}
    </>
  );
}
