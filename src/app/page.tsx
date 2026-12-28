import type { Metadata } from 'next';
import HomeClient from './HomeClient';
import { getSiteUrl } from '@/src/lib/site';
import { pageMetadata } from '@/src/lib/page-metadata';

export const metadata: Metadata = pageMetadata(
  '/',
  '歯科用 穴あきタオル（ドレープタオル）なら | O PREMIUM（オー・プレミアム）',
  '歯科用の穴あきタオル（ドレープタオル）を、超甘撚り糸のふわふわ感と吸水性で。治療中の水はね対策や患者様の不快感軽減に。3枚のお試しセット（2,000円・送料込み）もご用意しています。',
);

export default function Home() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: '合同会社Proof',
        url: siteUrl,
        email: 'proof.llc1107@gmail.com',
        address: {
          '@type': 'PostalAddress',
          postalCode: '567-0086',
          addressRegion: '大阪府',
          addressLocality: '茨木市',
          streetAddress: '彩都やまぶき2-2-B209',
          addressCountry: 'JP',
        },
        brand: { '@type': 'Brand', name: 'O PREMIUM' },
      },
      {
        '@type': 'WebSite',
        name: 'O PREMIUM（オー・プレミアム）',
        url: siteUrl,
        inLanguage: 'ja',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
